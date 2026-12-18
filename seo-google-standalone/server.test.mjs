import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,sign,createHash} from 'node:crypto';
import vm from 'node:vm';
import {createSeoServer} from './server.mjs';

const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const jwk={...publicKey.export({format:'jwk'}),kid:'test-key',alg:'RS256',use:'sig'};
const clientId='123-test.apps.googleusercontent.com';
const searchScope='https://www.googleapis.com/auth/webmasters.readonly';
const fakeToken='test-server-only-access-token';
const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
const challenge=s=>createHash('sha256').update(s).digest('base64url');
const jwt=(nonce,opts={})=>{
  const now=Math.floor(Date.now()/1000);
  const data=b64({alg:'RS256',kid:jwk.kid})+'.'+b64({iss:'https://accounts.google.com',aud:clientId,sub:'123456789000',iat:now,exp:now+600,nonce,email:'vtabsquare@gmail.com',email_verified:true,...opts});
  return data+'.'+sign('RSA-SHA256',Buffer.from(data),privateKey).toString('base64url');
};
test('private Google OAuth app, verified identity, and read-only data boundaries',async t=>{
  const originalFetch=globalThis.fetch, codes=new Map();
  let origin, lastTokenBody, apiCalls=0;
  const fake=async (url,options={})=>{
    const u=new URL(url);
    if(u.href==='https://oauth2.googleapis.com/token'){
      lastTokenBody=Object.fromEntries(options.body.entries());
      const data=codes.get(lastTokenBody.code);assert.ok(data);
      assert.equal(lastTokenBody.redirect_uri,origin+'/seo-intelligence/auth/callback');
      assert.equal(challenge(lastTokenBody.code_verifier),data.challenge);
      return Response.json({id_token:data.idToken,access_token:fakeToken,token_type:'Bearer',expires_in:3600,scope:data.scope??searchScope+' openid email'});
    }
    if(u.href==='https://www.googleapis.com/oauth2/v3/certs')return Response.json({keys:[jwk]});
    if(u.href==='https://www.googleapis.com/webmasters/v3/sites'){
      assert.equal(options.headers.authorization,'Bearer '+fakeToken);
      return Response.json({siteEntry:[{siteUrl:'sc-domain:vtabsquare.com',permissionLevel:'siteOwner'}]});
    }
    throw Error('Unexpected token endpoint');
  };
  globalThis.fetch=async(url,opts={})=>{
    if(String(url).includes('googleapis.com/webmasters/v3/sites/')&&String(url).endsWith('/searchAnalytics/query')){
      assert.equal(opts.headers.authorization,'Bearer '+fakeToken);apiCalls++;
      const body=JSON.parse(opts.body);assert.equal(body.dataState,'final');assert.equal(body.type,'web');
      return Response.json({rows:[{keys:body.dimensions.length?['test']:undefined,clicks:5,impressions:100,ctr:.05,position:12.4}]});
    }
    return originalFetch(url,opts);
  };
  const reserve=await import('node:net').then(net=>new Promise((resolve,reject)=>{const srv=net.createServer().listen(0,'127.0.0.1',()=>{const port=srv.address().port;srv.close(()=>resolve(port))});srv.on('error',reject)}));
  origin='http://127.0.0.1:'+reserve;
  const server=createSeoServer({NODE_ENV:'test',SEO_PUBLIC_ORIGIN:origin,GOOGLE_CLIENT_ID:clientId,GOOGLE_CLIENT_SECRET:'test-secret-only',SEO_ALLOWED_EMAIL:'vtabsquare@gmail.com'},fake);
  await new Promise(r=>server.listen(reserve,'127.0.0.1',r));t.after(()=>{globalThis.fetch=originalFetch;server.close()});
  const root=origin+'/seo-intelligence/';
  const req=(path='',options={})=>originalFetch(root+path,{redirect:'manual',...options});
  const assertApi=(path,cookie='',body={},headers={})=>req('api/'+path,{method:'POST',headers:{'content-type':'application/json','x-vtab-request':'1',origin,cookie,...headers},body:JSON.stringify(body)});
  const begin=async(code,claims={},scope=undefined,mutate=null)=>{
    const r=await req('auth/start');assert.equal(r.status,303);
    const u=new URL(r.headers.get('location'));
    assert.equal(u.origin,'https://accounts.google.com');assert.equal(u.searchParams.get('scope'),'openid email '+searchScope);
    assert.equal(u.searchParams.get('code_challenge_method'),'S256');
    const state=u.searchParams.get('state');
    const stateCookie=r.headers.get('set-cookie').split(';')[0];assert.ok(stateCookie.endsWith(state));assert.match(r.headers.get('set-cookie'),/HttpOnly; SameSite=Lax/);
    const nonce=u.searchParams.get('nonce'),idToken=jwt(nonce,claims);
    codes.set(code,{idToken:mutate?mutate(idToken):idToken,challenge:u.searchParams.get('code_challenge'),scope});
    return {state,stateCookie,callback:'auth/callback?code='+code+'&state='+state};
  };
  assert.equal((await req('health')).status,200);
  const login=await req();assert.equal(login.status,200);assert.match(await login.text(),/Sign in with Google/);
  assert.match(login.headers.get('content-security-policy'),/frame-ancestors 'none'/);
  assert.equal((await assertApi('gsc')).status,401);
  assert.equal((await assertApi('status','',{},{'oai-authenticated-user-id':'fake'})).status,401);
  const wrongState=await begin('wrongstate');assert.match((await req('auth/callback?code=wrongstate&state=wrong',{headers:{cookie:wrongState.stateCookie}})).headers.get('location'),/expired/);
  const unauthorized=await begin('other',{email:'another@gmail.com'});assert.match((await req(unauthorized.callback,{headers:{cookie:unauthorized.stateCookie}})).headers.get('location'),/denied/);
  const forged=await begin('forged',{},undefined,id=>id.slice(0,-6)+'AAAAAA');assert.match((await req(forged.callback,{headers:{cookie:forged.stateCookie}})).headers.get('location'),/auth/);
  const wrongNonce=await begin('nonce',{nonce:'wrong'});assert.match((await req(wrongNonce.callback,{headers:{cookie:wrongNonce.stateCookie}})).headers.get('location'),/auth/);
  const wrongAud=await begin('aud',{aud:'another.apps.googleusercontent.com'});assert.match((await req(wrongAud.callback,{headers:{cookie:wrongAud.stateCookie}})).headers.get('location'),/auth/);
  const unverified=await begin('unverified',{email_verified:false});assert.match((await req(unverified.callback,{headers:{cookie:unverified.stateCookie}})).headers.get('location'),/auth/);
  const noScope=await begin('limited',{},'openid email');const limited=await req(noScope.callback,{headers:{cookie:noScope.stateCookie}});
  let cookie=limited.headers.getSetCookie().find(c=>c.includes('session=')).split(';')[0];
  let status=await (await assertApi('status',cookie)).json();assert.equal(status.searchReady,false);assert.equal((await assertApi('gsc',cookie)).status,403);
  const good=await begin('good');const callback=await req(good.callback,{headers:{cookie:good.stateCookie}});
  assert.equal(callback.status,303);assert.equal(callback.headers.get('location'),'/seo-intelligence/');
  cookie=callback.headers.getSetCookie().find(c=>c.includes('session=')).split(';')[0];
  assert.ok(!cookie.includes(fakeToken));
  assert.match((await req(good.callback,{headers:{cookie:good.stateCookie}})).headers.get('location'),/expired/);
  const dashboard=await req('',{headers:{cookie}});assert.equal(dashboard.status,200);
  const page=await dashboard.text();assert.match(page,/VTAB SEO Intelligence/);assert.ok(!page.includes(fakeToken));assert.ok(!page.includes('test-secret-only'));assert.ok(!page.includes('service account JSON'));
  const script=page.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(script);
  assert.match(dashboard.headers.get('content-security-policy'),/script-src 'sha256-/);
  status=await (await assertApi('status',cookie)).json();assert.deepEqual(status,{email:'vtabsquare@gmail.com',searchReady:true,gaReady:false,gaId:null});
  assert.equal((await assertApi('status',cookie,{},{origin:'https://attacker.example'})).status,403);
  assert.equal((await assertApi('ga',cookie)).status,403);
  assert.equal((await assertApi('connect',cookie,{key:'fake'})).status,404);
  const report=await assertApi('gsc',cookie,{days:7,accessToken:'forged'});
  assert.equal(report.status,200);const data=await report.json();assert.equal(data.total.clicks,5);assert.equal(data.total.impressions,100);assert.equal(apiCalls,7);assert.ok(!JSON.stringify(data).includes(fakeToken));
  assert.equal((await assertApi('status',cookie.slice(0,-1)+'x')).status,401);
  assert.equal((await assertApi('logout',cookie)).status,200);
  assert.equal((await assertApi('gsc',cookie)).status,401);
});
