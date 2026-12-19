import assert from 'node:assert/strict';
import { createSeoServer } from './server.mjs';
const base = 'http://127.0.0.1';
const allowedId = 'admin-test-id';
const wrongId = 'not-an-admin';
const secret=Buffer.alloc(32, 12).toString('base64');
const vault=Buffer.alloc(32, 34).toString('base64');
const env = { NODE_ENV:'test', SEO_ADMIN_ORIGIN:base, SUPABASE_URL:'https://project.supabase.co',
  SUPABASE_ANON_KEY:'test-anon-key', SEO_ALLOWED_USER_IDS:allowedId,
  SEO_SESSION_SECRET:secret, SEO_VAULT_KEY:vault };
const jwt = (name,exp=Math.floor(Date.now()/1000)+600) => 'test.'+Buffer.from(JSON.stringify({exp})).toString('base64url')+'.'+name;
const admin=jwt('admin'), wrong=jwt('wrong'), expired=jwt('admin',Math.floor(Date.now()/1000)-2);
let verificationCalls=0;
const fetcher=async(url,opts)=>{
  assert.equal(url,'https://project.supabase.co/auth/v1/user');
  assert.equal(opts.headers.apikey,'test-anon-key');
  verificationCalls++;
  if(opts.headers.authorization==='Bearer '+admin||opts.headers.authorization==='Bearer '+expired) return Response.json({id:allowedId,email:'administrator@example.com'});
  if(opts.headers.authorization==='Bearer '+wrong) return Response.json({id:wrongId,email:'wrong@example.com'});
  return new Response(null,{status:401});
};
const server=createSeoServer(env,fetcher);
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin=base+':'+server.address().port;
// The external origin is configured and deliberately independent of bind port.
const request=(path,options={})=>fetch(origin+'/seo-intelligence/'+path,{...options,headers:{...(options.headers||{})}});
const mutation=(path,method,headers={},body)=>request(path,{method,headers:{origin:base,'x-vtab-request':'1',...headers},body});
try{
  assert.equal((await request('health')).status,200);
  assert.equal((await request('')).status,401);
  assert.equal((await request('',{headers:{'oai-authenticated-user-id':allowedId}})).status,401);
  assert.equal((await mutation('session','POST',{origin:'https://evil.example',authorization:'Bearer '+admin})).status,403);
  assert.equal(verificationCalls,0);
  assert.equal((await mutation('session','POST',{authorization:'Bearer '+wrong})).status,403);
  assert.equal((await mutation('session','POST',{authorization:'Bearer '+expired})).status,403);
  const login=await mutation('session','POST',{authorization:'Bearer '+admin});
  assert.equal(login.status,200);assert.equal((await login.json()).authenticated,true);
  const raw=login.headers.get('set-cookie');assert.match(raw,/HttpOnly; SameSite=Strict/);assert.match(raw,/Path=\/seo-intelligence\//);
  const cookie=raw.split(';')[0];
  assert.equal((await request('',{headers:{cookie:cookie+'x'}})).status,401);
  const page=await request('',{headers:{cookie}});
  assert.equal(page.status,200);assert.equal(page.headers.get('x-frame-options'),'SAMEORIGIN');assert.match(page.headers.get('content-security-policy'),/frame-ancestors 'self'/);
  const html=await page.text();assert.match(html,/fetch\("\.\/api\/"\+path/);assert.match(html,/VTAB SEO/);
  new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
  const status=await mutation('api/status','POST',{cookie,'content-type':'application/json','oai-authenticated-user-id':'spoof','oai-authenticated-user-email':'spoof@example.com'},'{}');
  assert.equal(status.status,200);const result=await status.json();assert.equal(result.email,'administrator@example.com');assert.equal(result.serverKey,false);
  assert.equal((await mutation('api/status','POST',{'content-type':'application/json'},'{}')).status,401);
  assert.equal((await mutation('api/gsc','POST',{cookie,'content-type':'application/json'},'{}')).status,401);
  assert.equal((await request('api/status',{headers:{cookie}})).status,405);
  const logout=await mutation('session','DELETE',{cookie});assert.equal(logout.status,200);assert.match(logout.headers.get('set-cookie'),/Max-Age=0/);
  // In production, the local server refuses any insecure origin.
  assert.throws(()=>createSeoServer({...env,NODE_ENV:'production'},fetcher),/HTTPS origin/);
  assert.throws(()=>createSeoServer({...env,SEO_ALLOWED_USER_IDS:'*'},fetcher),/concrete administrator IDs/);
  console.log('PASS: protected routes, CSRF, explicit user allowlist, signed cookie and tamper rejection, verified identity, no-data behavior, native app and logout.');
} finally {await new Promise(resolve=>server.close(resolve))}
