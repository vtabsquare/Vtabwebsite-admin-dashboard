/** Standalone VTAB SEO server. No Supabase, no Google password, no client-side token. */
import http from 'node:http';
import { randomBytes, createHash, createPublicKey, verify, timingSafeEqual } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import worker from './worker.mjs';

const ROOT='/seo-intelligence/';
const SESSION='__Secure-vtab_seo_google_session', STATE='__Secure-vtab_seo_google_state';
const SEARCH='https://www.googleapis.com/auth/webmasters.readonly';
const ANALYTICS='https://www.googleapis.com/auth/analytics.readonly';
const PROPERTY='sc-domain:vtabsquare.com';
const AUTH='https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN='https://oauth2.googleapis.com/token';
const KEYS='https://www.googleapis.com/oauth2/v3/certs';
const SITES='https://www.googleapis.com/webmasters/v3/sites';
const random=()=>randomBytes(32).toString('base64url');
const hash=x=>createHash('sha256').update(x).digest('base64url');
function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&timingSafeEqual(x,y)}
function config(env){
  const origin=new URL(env.SEO_PUBLIC_ORIGIN||'');
  const test=env.NODE_ENV==='test'&&origin.hostname==='127.0.0.1'&&origin.protocol==='http:';
  if((!test&&origin.protocol!=='https:')||origin.pathname!=='/'||origin.search||origin.hash||origin.username||origin.password)throw Error('SEO_PUBLIC_ORIGIN must be an exact HTTPS origin');
  const id=env.GOOGLE_CLIENT_ID||'',secret=env.GOOGLE_CLIENT_SECRET||'';
  if(!/^[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(id)||!secret||secret.length>256)throw Error('Configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET');
  // Gmail is verified by Google. Optionally pin the immutable Google subject after verification.
  const email=(env.SEO_ALLOWED_EMAIL||'').trim().toLowerCase();
  if(!/^[a-z0-9][a-z0-9.+_-]*@gmail\.com$/.test(email))throw Error('Configure one explicit authorized Gmail account');
  const subject=(env.SEO_ALLOWED_GOOGLE_SUB||'').trim();
  if(subject&&!/^\d{5,64}$/.test(subject))throw Error('Invalid Google subject');
  const ga=(env.SEO_GA_PROPERTY_ID||'').trim();
  if(ga&&!/^\d{3,15}$/.test(ga))throw Error('SEO_GA_PROPERTY_ID must be numeric');
  return {origin:origin.origin, redirect:origin.origin+ROOT+'auth/callback',id,secret,email,subject,ga,test,
    scopes:['openid','email',SEARCH,...(ga?[ANALYTICS]:[])]};
}
function cookie(cfg,name,value,maxAge){return name+'='+value+'; Path='+ROOT+'; Max-Age='+maxAge+'; HttpOnly; SameSite=Lax'+(cfg.test?'':'; Secure')}
function readCookie(req,name){const found=String(req.headers.cookie||'').split(';').map(s=>s.trim()).filter(s=>s.startsWith(name+'='));if(found.length!==1)return '';const value=found[0].slice(name.length+1);return /^[a-zA-Z0-9_-]{43}$/.test(value)?value:''}
const headers={
  'cache-control':'no-store, private',
  'x-content-type-options':'nosniff',
  'x-robots-tag':'noindex, nofollow, noarchive',
  'referrer-policy':'no-referrer',
  'x-frame-options':'DENY',
  'permissions-policy':'camera=(), microphone=(), geolocation=()'
};
function send(res,status,body,extra={}){res.writeHead(status,{...headers,...extra});res.end(body)}
function json(res,status,data,extra={}){send(res,status,JSON.stringify(data),{'content-type':'application/json; charset=utf-8',...extra})}
function redirect(res,location,extra={}){send(res,303,'',{location,...extra})}
function csp(html){
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>"'sha256-"+createHash('sha256').update(m[1]).digest('base64')+"'");
  return "default-src 'none'; script-src "+(scripts.join(' ')||"'none'")+"; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'";
}
function html(res,status,page,extra={}){send(res,status,page,{'content-type':'text/html; charset=utf-8','content-security-policy':csp(page),...extra})}
function loginPage(reason=''){
  const messages={denied:'This account is not authorized for VTAB SEO Intelligence.',auth:'Google sign-in was not completed. Please try again.',expired:'The sign-in request expired. Please try again.',busy:'Too many sign-in requests. Please retry shortly.'};
  const msg=messages[reason]||'';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Sign in | VTAB SEO Intelligence</title><style>
  *{box-sizing:border-box}body{margin:0;background:#0d1d33;color:#edf3ff;font:16px/1.5 system-ui,sans-serif;min-height:100vh;display:grid;place-items:center;padding:24px}.wrap{width:min(100%,460px)}.mark{display:flex;align-items:center;gap:12px;margin-bottom:30px;font-weight:700;letter-spacing:.02em}.logo{background:#3269ed;width:44px;height:44px;border-radius:10px;display:grid;place-items:center;font-size:24px}section{background:#fff;color:#142337;border-radius:18px;padding:32px;box-shadow:0 20px 65px #0003}h1{font-size:27px;line-height:1.18;letter-spacing:-.025em;margin:0 0 12px}p{margin:0 0 20px;color:#64748b}.btn{display:flex;gap:12px;align-items:center;justify-content:center;background:#fff;border:1px solid #d2dce9;border-radius:9px;min-height:47px;font-size:15px;color:#142337;font-weight:650;cursor:pointer;width:100%}.btn:hover{background:#f5f8ff}.g{font-size:21px;color:#4285f4}.note{font-size:13px;margin:17px 0 0}.error{padding:12px;border-radius:7px;background:#fff2eb;color:#9b361f;margin-bottom:16px;font-size:14px}.foot{color:#a6b8d2;margin-top:18px;font-size:13px;text-align:center}
  </style></head><body><div class="wrap"><div class="mark"><span class="logo">V</span>VTAB Square</div><section><h1>SEO Intelligence</h1><p>Private website performance and technical health dashboard.</p>${msg?'<div role="alert" class="error">'+msg+'</div>':''}<form action="./auth/start" method="get"><button class="btn" type="submit"><span class="g">G</span> Sign in with Google</button></form><p class="note">Uses the authorized company Google account and read-only Search Console access. No Google password is entered here.</p></section><div class="foot">vtabsquare.com · Administrator access only</div></div></body></html>`;
}
async function fetchJson(fetcher,url,options={}){
  const r=await fetcher(url,{...options,redirect:'error',signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('Google request failed');
  return r.json();
}
function parsePart(s){if(!/^[A-Za-z0-9_-]+$/.test(s))throw Error('Invalid ID token');return JSON.parse(Buffer.from(s,'base64url').toString('utf8'))}
async function identity(idToken,cfg,pending,fetcher){
  if(typeof idToken!=='string'||idToken.length>16000)throw Error('Missing ID token');
  const parts=idToken.split('.');if(parts.length!==3)throw Error('Malformed ID token');
  const [a,b,s]=parts,head=parsePart(a),claims=parsePart(b);
  if(head.alg!=='RS256'||typeof head.kid!=='string'||head.kid.length>256)throw Error('Wrong signing algorithm');
  const keys=await fetchJson(fetcher,KEYS);
  const jwk=keys.keys?.find(k=>k.kid===head.kid&&k.kty==='RSA'&&(!k.use||k.use==='sig')&&(!k.alg||k.alg==='RS256'));
  if(!jwk||!verify('RSA-SHA256',Buffer.from(a+'.'+b),createPublicKey({key:jwk,format:'jwk'}),Buffer.from(s,'base64url')))throw Error('Signature invalid');
  const now=Math.floor(Date.now()/1000);
  if(!['https://accounts.google.com','accounts.google.com'].includes(claims.iss)||claims.aud!==cfg.id||(claims.azp&&claims.azp!==cfg.id)||!Number.isFinite(claims.exp)||claims.exp<=now||!Number.isFinite(claims.iat)||claims.iat>now+60||claims.iat<now-600||!equal(claims.nonce,pending.nonce)||typeof claims.sub!=='string'||!claims.sub||claims.email_verified!==true||typeof claims.email!=='string')throw Error('Invalid identity claims');
  if(claims.email.toLowerCase()!==cfg.email||(cfg.subject&&claims.sub!==cfg.subject))return null;
  return {sub:claims.sub,email:claims.email.toLowerCase()};
}
async function read(req){let size=0;const parts=[];for await(const chunk of req){size+=chunk.length;if(size>24000)throw Error('Body too large');parts.push(chunk)}return Buffer.concat(parts)}
function purge(map){const now=Date.now();for(const [key,val] of map)if(val.expiresAt<=now)map.delete(key)}
export function createSeoServer(env=process.env,fetcher=fetch){
  const cfg=config(env),pending=new Map(),sessions=new Map();
  return http.createServer(async(req,res)=>{
    let url;try{url=new URL(req.url,cfg.origin)}catch{return json(res,400,{error:'Invalid URL'})}
    if(url.origin!==cfg.origin||!url.pathname.startsWith(ROOT))return json(res,404,{error:'Not found'});
    const path=url.pathname.slice(ROOT.length),method=req.method||'GET';
    const sessionId=readCookie(req,SESSION);
    purge(pending);purge(sessions);
    const session=sessions.get(sessionId?hash(sessionId):'');
    if(path==='health'&&method==='GET')return json(res,200,{status:'ok',app:'VTAB SEO Intelligence'});
    if(path==='auth/start'&&method==='GET'){
      if(pending.size>=128)return html(res,503,loginPage('busy'));
      // Replace any existing pending state from this browser.
      const old=readCookie(req,STATE);if(old)pending.delete(hash(old));
      const state=random(),nonce=random(),verifier=random();
      pending.set(hash(state),{nonce,verifier,expiresAt:Date.now()+5*60000});
      const target=new URL(AUTH);
      target.search=new URLSearchParams({client_id:cfg.id,redirect_uri:cfg.redirect,response_type:'code',scope:cfg.scopes.join(' '),state,nonce,code_challenge:hash(verifier),code_challenge_method:'S256',access_type:'online',prompt:'select_account',login_hint:cfg.email}).toString();
      return redirect(res,target.href,{'set-cookie':cookie(cfg,STATE,state,300)});
    }
    if(path==='auth/callback'&&method==='GET'){
      const state=readCookie(req,STATE),stored=pending.get(state?hash(state):'');
      const clear=cookie(cfg,STATE,'',0);
      const fail=(reason)=>redirect(res,ROOT+'?error='+reason,{'set-cookie':clear});
      if(!stored||!equal(state,url.searchParams.get('state')))return fail('expired');
      pending.delete(hash(state)); // single-use even on error
      const code=url.searchParams.get('code');
      if(url.searchParams.has('error')||!code||code.length>4096)return fail('auth');
      try{
        const tokens=await fetchJson(fetcher,TOKEN,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code,client_id:cfg.id,client_secret:cfg.secret,redirect_uri:cfg.redirect,grant_type:'authorization_code',code_verifier:stored.verifier})});
        const who=await identity(tokens.id_token,cfg,stored,fetcher);
        if(!who)return fail('denied');
        const secs=Math.floor(Math.min(3600,Number(tokens.expires_in)))-15;
        if(typeof tokens.access_token!=='string'||!tokens.access_token||tokens.access_token.length>12000||String(tokens.token_type).toLowerCase()!=='bearer'||!Number.isFinite(secs)||secs<30)throw Error('Invalid access token');
        const scopes=String(tokens.scope||'').split(/\s+/).filter(Boolean);
        let searchReady=false;
        if(scopes.includes(SEARCH)){
          try{
            const sites=await fetchJson(fetcher,SITES,{headers:{authorization:'Bearer '+tokens.access_token}});
            searchReady=!!sites.siteEntry?.some(x=>x.siteUrl===PROPERTY&&['siteOwner','siteFullUser','siteRestrictedUser'].includes(x.permissionLevel));
          }catch{}
        }
        // Use in-memory opaque session, no refresh tokens or persistent credentials.
        if(sessionId)sessions.delete(hash(sessionId));
        while(sessions.size>=16)sessions.delete(sessions.keys().next().value);
        const sid=random(), expiresAt=Date.now()+secs*1000;
        sessions.set(hash(sid),{...who,accessToken:tokens.access_token,scopes,expiresAt,searchReady});
        // Cookie max-age is bounded by token expiry. Use a clean redirect to remove OAuth code.
        return redirect(res,ROOT,{'set-cookie':[clear,cookie(cfg,SESSION,sid,secs)]});
      }catch{return fail('auth')}
    }
    if(path===''&&method==='GET'&&!session)return html(res,200,loginPage(url.searchParams.get('error')),{'set-cookie':cookie(cfg,SESSION,'',0)});
    if(!session)return json(res,401,{error:'Authorized Google sign-in required.'});
    if(path!==''&&!path.startsWith('api/'))return json(res,404,{error:'Not found'});
    if((path===''&&method!=='GET')||(path.startsWith('api/')&&method!=='POST'))return json(res,405,{error:'Method not allowed'});
    if(method==='POST'&&(req.headers.origin!==cfg.origin||req.headers['x-vtab-request']!=='1'))return json(res,403,{error:'Cross-origin request rejected.'});
    if(path==='api/logout'){sessions.delete(hash(sessionId));return json(res,200,{authenticated:false},{'set-cookie':cookie(cfg,SESSION,'',0)})}
    // Limit expensive work per session, without making Google calls for unauthorized users.
    if(session.busy&&path!=='api/status')return json(res,429,{error:'Another SEO request is running. Try again shortly.'});
    const lock=path.startsWith('api/')&&path!=='api/status';if(lock)session.busy=true;
    try{
      const safeHeaders=new Headers();
      for(const h of ['content-type','x-vtab-request','origin'])if(req.headers[h])safeHeaders.set(h,String(req.headers[h]));
      const body=method==='POST'?await read(req):undefined;
      const r=await worker.fetch(new Request(cfg.origin+'/'+path,{method,headers:safeHeaders,body}),{...env,SEO_GA_PROPERTY_ID:cfg.ga},{google:session});
      const contentType=r.headers.get('content-type')||'application/octet-stream';
      if(contentType.includes('text/html'))return html(res,r.status,await r.text());
      return send(res,r.status,Buffer.from(await r.arrayBuffer()),{'content-type':contentType});
    }catch{return json(res,502,{error:'SEO operation unavailable. Please retry.'})}finally{if(lock)session.busy=false}
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const port=Number(process.env.SEO_PORT||8073);
  if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid SEO_PORT');
  const server=createSeoServer();
  server.listen(port,'127.0.0.1',()=>console.log('VTAB SEO Intelligence listening on loopback port '+port));
}
