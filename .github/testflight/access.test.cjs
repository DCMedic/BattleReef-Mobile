const test = require('node:test');
const assert = require('node:assert/strict');
const {generateKeyPairSync,verify} = require('node:crypto');
const {run,token} = require('./access.cjs');
const email = 'test@example.invalid';
function fixture({member=false, external=false, all=false, extra=false, absent=false, stale=false, expired=false, invited=false, missing=false}={}) {
  const posts=[];
  const build={type:'builds',id:'b',attributes:{version:'4',processingState:'VALID',expired,expirationDate:'2099-01-01'}};
  const call=async (path,q={},body)=>{
    if (body) {
      posts.push([path,body]);
      member=!stale;
      return;
    }
    switch (path) {
      case 'apps/6852904890': return {id:'6852904890',attributes:{bundleId:'com.battlereef.mobile'}};
      case 'betaGroups': return [{id:'g',type:path,attributes:{name:'BattleReef Internal',isInternalGroup:!external,hasAccessToAllBuilds:all}}];
      case 'builds': return missing && q['filter[id]'] ? [] : extra && q['filter[expired]'] ? [build,build] : [build];
      case 'builds/b/buildBetaDetail': return {attributes:{internalBuildState:'IN_BETA_TESTING'}};
      case 'betaTesters': return absent || (!member && q['filter[betaGroups]']) ? [] :
        [{type:path,id:'t',attributes:{email,inviteType:'EMAIL',state:invited?'INVITED':'ACCEPTED'}}];
      default: throw Error('Unexpected path');
    }
  };
  return {posts,execute:operation=>run(call,email,operation,()=>{})};
}
test('inspection never writes and restore is idempotent',async()=>{
  const f=fixture();
  await f.execute('inspect');
  assert.equal(f.posts.length,0);
  await f.execute('restore');
  await f.execute('restore');
  assert.deepEqual(f.posts,[['betaGroups/g/relationships/betaTesters',{data:[{type:'betaTesters',id:'t'}]}]]);
});
for (const opt of ['external','all','extra','absent','expired','missing','invited']) {
  test('refuses unsafe or unresolved case '+opt, async()=>{
    const f=fixture({[opt]:true,member:opt==='invited'});
    await assert.rejects(f.execute('restore'));
    assert.equal(f.posts.length,0);
  });
}
test('no blind retry after an unconfirmed change',async()=>{
  const f=fixture({stale:true});
  await assert.rejects(f.execute('restore'),/pending/);
  assert.equal(f.posts.length,1);
});
test('short-lived Apple tokens verify with a disposable local key',()=>{
  const {privateKey,publicKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'});
  const jwt=token({ASC_PRIVATE_KEY:privateKey.export({format:'pem',type:'pkcs8'}),ASC_KEY_ID:'ABCDEF1234'});
  const [h,p,s]=jwt.split('.');
  assert.ok(verify('sha256',Buffer.from(h+'.'+p),{key:publicKey,dsaEncoding:'ieee-p1363'},Buffer.from(s,'base64url')));
  const claims=JSON.parse(Buffer.from(p,'base64url'));
  assert.equal(claims.sub,'user');
  assert.equal(claims.exp-claims.iat,180);
});
