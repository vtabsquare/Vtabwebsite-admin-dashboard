/**
 * Native VTAB SEO server: loopback-only HTTP behind the existing TLS reverse proxy.
 * External request identity headers are ignored. Supabase verifies each
 * administrator token before we issue a short-lived, path-scoped session.
 */
import http from 'node:http';
import { createHmac, timingSafeEqual, randomBytes } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import worker from './worker.mjs';

const ROOT = '/seo-intelligence/';
const COOKIE = 'vtab_seo_session';
const MAX_BODY = 24_000;
const TTL = 8 * 60;
const json = (res, code, body, extra = {}) => {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex, nofollow',
    ...extra });
  res.end(JSON.stringify(body));
};
function config(env) {
  const req = k => {
    if (!env[k]) throw new Error('Missing ' + k);
    return env[k];
  };
  const origin = new URL(req('SEO_ADMIN_ORIGIN'));
  const testMode = env.NODE_ENV === 'test' && origin.hostname === '127.0.0.1';
  if ((!testMode && origin.protocol !== 'https:') || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) throw Error('SEO_ADMIN_ORIGIN must be an HTTPS origin.');
  const supabase = new URL(req('SUPABASE_URL'));
  if (supabase.protocol !== 'https:' || supabase.pathname !== '/' || supabase.search || supabase.hash || supabase.username || supabase.password) throw Error('SUPABASE_URL must be an HTTPS origin.');
  const ids = new Set(req('SEO_ALLOWED_USER_IDS').split(',').map(x => x.trim()).filter(Boolean));
  if (!ids.size || ids.has('*')) throw Error('Specify concrete administrator IDs.');
  const key = Buffer.from(req('SEO_SESSION_SECRET'),'base64');
  if (key.length < 32) throw Error('SEO_SESSION_SECRET must decode to at least 32 bytes.');
  if (Buffer.from(req('SEO_VAULT_KEY'),'base64').length !== 32) throw Error('SEO_VAULT_KEY must decode to exactly 32 bytes.');
  return { origin:origin.origin, supabase:supabase.origin, anon:req('SUPABASE_ANON_KEY'), ids, key, testMode };
}
const b64 = v => Buffer.from(v).toString('base64url');
const sig = (payload, key) => createHmac('sha256', key).update(payload).digest('base64url');
function equal(a, b) {
  const x=Buffer.from(a), y=Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x,y);
}
function issue(user, exp, cfg) {
  const payload = b64(JSON.stringify({sub:user.id,email:user.email||'', exp, nonce:randomBytes(12).toString('base64url')}));
  return payload+'.'+sig(payload,cfg.key);
}
function readSession(req, cfg) {
  try {
    const cookies = String(req.headers.cookie || '').split(';').map(x=>x.trim());
    const match = cookies.find(x=>x.startsWith(COOKIE+'='));
    if (!match) return null;
    const raw = match.slice(COOKIE.length+1);
    if (raw.length>4096) return null;
    const [payload,signature,extra]=raw.split('.');
    if (!payload || !signature || extra || !equal(signature,sig(payload,cfg.key))) return null;
    const v=JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));
    if (!cfg.ids.has(v.sub) || !(v.exp > Math.floor(Date.now()/1000))) return null;
    return v;
  } catch { return null; }
}
function cookie(cfg, value, seconds) {
  return COOKIE+'='+value+'; Path='+ROOT+'; Max-Age='+seconds+'; HttpOnly; SameSite=Strict'+(cfg.testMode?'':'; Secure');
}
async function verifyAdmin(token,cfg,fetcher) {
  if (!token || token.length>8192) return null;
  const r = await fetcher(cfg.supabase+'/auth/v1/user', {
    method:'GET',
    headers:{apikey:cfg.anon,authorization:'Bearer '+token},
    redirect:'error',
    signal:AbortSignal.timeout(8000)
  });
  if (!r.ok) return null;
  const user=await r.json();
  if (!user?.id || !cfg.ids.has(user.id)) return null;
  // The token was validated by Supabase first. Only use the JWT claim to
  // constrain (never extend) the local cookie expiry.
  let exp;
  try { exp=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString('utf8')).exp; }
  catch { return null; }
  const now=Math.floor(Date.now()/1000);
  if (!Number.isFinite(exp) || exp<=now) return null;
  return {user,exp:Math.min(exp,now+TTL)};
}
async function readBody(req) {
  const chunks=[];let total=0;
  for await(const chunk of req){ total+=chunk.length; if(total>MAX_BODY) throw Error('Request too large'); chunks.push(chunk); }
  return Buffer.concat(chunks);
}
export function createSeoServer(env=process.env,fetcher=fetch) {
  const cfg=config(env);
  return http.createServer(async(req,res)=>{
    // Do not trust Host, X-Forwarded-Host, or caller-supplied identity headers.
    let url;
    try { url=new URL(req.url,cfg.origin); } catch { return json(res,400,{error:'Invalid request.'}); }
    if(url.origin!==cfg.origin||!url.pathname.startsWith(ROOT))return json(res,404,{error:'Not found.'});
    const path=url.pathname.slice(ROOT.length);
    const method=req.method||'GET';
    if(path==='health'&&method==='GET')return json(res,200,{status:'ok',app:'VTAB SEO Intelligence'});
    const isMutation=method!=='GET'&&method!=='HEAD';
    if(isMutation&&(req.headers.origin!==cfg.origin||req.headers['x-vtab-request']!=='1'))return json(res,403,{error:'Cross-origin request rejected.'});
    if(path==='session') {
      if(method==='DELETE')return json(res,200,{authenticated:false},{'set-cookie':cookie(cfg,'',0)});
      if(method!=='POST')return json(res,405,{error:'Method not allowed.'});
      try{
        const header=String(req.headers.authorization||'');
        const validated=await verifyAdmin(header.startsWith('Bearer ')?header.slice(7):'',cfg,fetcher);
        if(!validated)return json(res,403,{error:'Administrator authorization required.'});
        const seconds=Math.max(1,validated.exp-Math.floor(Date.now()/1000));
        return json(res,200,{authenticated:true},{'set-cookie':cookie(cfg,issue(validated.user,validated.exp,cfg),seconds)});
      }catch {return json(res,502,{error:'Unable to verify the administrator session.'});}
    }
    const session=readSession(req,cfg);
    if(!session)return json(res,401,{error:'Open SEO Intelligence from the signed-in administration portal.'});
    if(path===''&&method!=='GET')return json(res,405,{error:'Method not allowed.'});
    if(path!==''&&!path.startsWith('api/'))return json(res,404,{error:'Not found.'});
    if(path.startsWith('api/')&&method!=='POST')return json(res,405,{error:'Method not allowed.'});
    try{
      const headers=new Headers();
      for(const h of ['content-type','origin','x-vtab-request']) if(req.headers[h])headers.set(h,String(req.headers[h]));
      // These are generated by the verified local session, never copied from
      // the public request. Worker authorization uses these server-only values.
      headers.set('oai-authenticated-user-id',session.sub);
      if(session.email) headers.set('oai-authenticated-user-email',session.email);
      const body=method==='POST'?await readBody(req):undefined;
      const result=await worker.fetch(new Request(cfg.origin+'/'+path+url.search,{method,headers,body}),env,{});
      const out=Object.fromEntries(result.headers);
      out['cache-control']='no-store';
      out['x-frame-options']='SAMEORIGIN';
      out['content-security-policy']="frame-ancestors 'self'; base-uri 'none'; object-src 'none'";
      out['referrer-policy']='no-referrer';
      out['x-robots-tag']='noindex, nofollow';
      res.writeHead(result.status,out);
      res.end(Buffer.from(await result.arrayBuffer()));
    }catch {return json(res,502,{error:'SEO operation unavailable. Please retry.'});}
  });
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const port=Number(process.env.SEO_PORT||8073);
  const server=createSeoServer();
  server.listen(port,'127.0.0.1',()=>console.log('VTAB SEO listening on loopback port '+port));
}
