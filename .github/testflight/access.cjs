'use strict';
const { sign, createPrivateKey } = require('node:crypto');
const { appendFileSync } = require('node:fs');

const app = '6852904890';
const groupName = 'BattleReef Internal';
function requireTrue(ok, reason) {
  if (!ok) throw new Error(reason);
}
function token(env) {
  const { ASC_PRIVATE_KEY: pem, ASC_KEY_ID: kid, ASC_ISSUER_ID: issuer } = env;
  requireTrue(pem && /^[A-Z0-9]{10}$/.test(kid || ''), 'Missing or invalid Apple key configuration');
  requireTrue(!issuer || /^[a-f0-9-]{36}$/i.test(issuer), 'Invalid issuer');
  const key = createPrivateKey(pem);
  requireTrue(key.asymmetricKeyDetails?.namedCurve === 'prime256v1', 'Unexpected signing key type');
  const now = Math.floor(Date.now()/1000);
  const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const claims = { ...(issuer ? {iss: issuer} : {sub: 'user'}), iat: now, exp: now+180, aud:'appstoreconnect-v1' };
  const data = encode({alg:'ES256',kid,typ:'JWT'}) + '.' + encode(claims);
  return data + '.' + sign('sha256',Buffer.from(data),{key,dsaEncoding:'ieee-p1363'}).toString('base64url');
}
function api(jwt) {
  return async (path, query={}, body) => {
    const url = new URL('https://api.appstoreconnect.apple.com/v1/' + path);
    url.search = new URLSearchParams(query).toString();
    const res = await fetch(url, {
      method: body ? 'POST' : 'GET', redirect:'error', signal: AbortSignal.timeout(15000),
      headers: {Authorization:'Bearer '+jwt,'Content-Type':'application/json'},
      body: body ? JSON.stringify(body) : undefined
    });
    requireTrue(res.status === (body ? 204 : 200), 'Apple HTTP '+res.status+' on '+path.split('/')[0]+'. Inspect again before any retry.');
    if (body) return;
    const result = await res.json();
    requireTrue(!result.links?.next && !result.errors && result.data, 'Incomplete Apple response');
    return result.data;
  };
}
function one(rows, type) {
  requireTrue(Array.isArray(rows) && rows.length===1 && rows[0].type===type && /^[a-z0-9-]+$/i.test(rows[0].id || ''),
    'Expected exactly one '+type+' record. Check App Store Connect manually.');
  return rows[0];
}
async function run(call, email, operation, log) {
  requireTrue(['inspect','restore'].includes(operation), 'Invalid operation');
  requireTrue(/^[^@\s,]+@[^@\s,]+$/.test(email || ''), 'Configure ASC_TESTER_EMAIL');
  const application = await call('apps/'+app);
  requireTrue(application.id===app && application.attributes.bundleId==='com.battlereef.mobile','Wrong app');
  const group = one(await call('betaGroups',{'filter[app]':app,'filter[name]':groupName}),'betaGroups');
  const ga = group.attributes;
  requireTrue(ga.name===groupName && ga.isInternalGroup===true && !ga.publicLinkEnabled && !ga.publicLink,'Unsafe group');
  const build = one(await call('builds',{'filter[app]':app,'filter[version]':'4',
    'filter[preReleaseVersion.version]':'0.9.2','filter[preReleaseVersion.platform]':'IOS'}),'builds');
  const ba = build.attributes;
  requireTrue(ba.version==='4' && ba.expired===false && Date.parse(ba.expirationDate)>Date.now() &&
    ba.processingState==='VALID','Build unavailable or expired');
  const detail = await call('builds/'+build.id+'/buildBetaDetail');
  requireTrue(detail.attributes.internalBuildState==='IN_BETA_TESTING','Build is not in internal testing');
  const assigned = one(await call('builds',{'filter[app]':app,'filter[id]':build.id,'filter[betaGroups]':group.id}),'builds');
  requireTrue(assigned.id===build.id,'Group lacks Build 4');
  log('Verified iOS 0.9.2 (4) in BattleReef Internal.');
  const lookup = async (filters={}) => {
    const rows = await call('betaTesters',{'filter[email]':email,...filters});
    if (Array.isArray(rows) && !rows.length) return null;
    const row = one(rows,'betaTesters');
    requireTrue(row.attributes.email?.toLowerCase()===email.toLowerCase() && row.attributes.inviteType==='EMAIL','Tester identity mismatch');
    return row;
  };
  const tester = await lookup();
  requireTrue(tester,'Tester record missing. Check internal eligibility and invite manually.');
  const member = async () => {
    const row = await lookup({'filter[betaGroups]':group.id});
    if (!row) return false;
    requireTrue(row.id===tester.id,'Membership identity mismatch');
    const state = row.attributes.state;
    requireTrue(['ACCEPTED','INSTALLED','INVITED','NOT_INVITED','REVOKED'].includes(state),'Unknown tester state');
    log('Group membership present. Tester state '+state+'.');
    const access = await lookup({'filter[builds]':build.id});
    requireTrue(access?.id===tester.id,'Build access unconfirmed. Inspect again after Apple syncs.');
    requireTrue(['ACCEPTED','INSTALLED'].includes(state),'Invitation or account action needed. No automatic resend.');
    log('Apple confirms tester association with Build 4. Verify on device.');
    return true;
  };
  if (await member()) return;
  log('Tester missing from the internal group.');
  if (operation==='inspect') return;
  requireTrue(ga.hasAccessToAllBuilds===false,'Group grants all builds. Manual review required.');
  const active = one(await call('builds',{'filter[app]':app,'filter[betaGroups]':group.id,'filter[expired]':'false'}),'builds');
  requireTrue(active.id===build.id,'Group grants additional builds. Manual review required.');
  if (await member()) return;
  log('Attempting one membership addition. Inspect again if interrupted.');
  await call('betaGroups/'+group.id+'/relationships/betaTesters',{}, {data:[{type:'betaTesters',id:tester.id}]});
  log('Apple accepted the addition. Checking membership.');
  requireTrue(await member(),'Membership pending. Inspect again after Apple syncs.');
}
module.exports = {run,token};
if (require.main===module) {
  const log = text => {
    console.log(text);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,text+'\n\n');
  };
  Promise.resolve().then(()=>run(api(token(process.env)),process.env.ASC_TESTER_EMAIL,process.env.OPERATION,log))
    .catch(e=>{log(e.constructor===Error && !e.code ? e.message : 'Credential, network or response error. Check configuration and inspect again.');process.exitCode=1;});
}
