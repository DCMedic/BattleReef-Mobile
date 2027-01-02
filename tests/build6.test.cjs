const {test} = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const {catalog, edition} = require('../src/data/catalog.ts');
const {identityReviews} = require('../src/data/registry-edition.ts');
const {inventoryCheck} = require('../src/data/inventory-check.ts');
const {loadProfiles, matches} = require('../src/data/reference.ts');

test('five GHL records distinguish base controllers, standalone units and accessories', () => {
  const devices = catalog.filter(p=>p.manufacturer==='GHL');
  assert.equal(devices.length,5);
  for (const p of devices) {
    assert.equal(matches(catalog,p.name)[0],p);
    assert.equal(new URL(p.source).hostname,'www.aquariumcomputer.com');
    assert.match(p.specification,/inventory only/);
    assert.equal(inventoryCheck(p,{type:'reef',volumeGallons:500}),null);
  }
  assert.match(matches(devices,'Doser 2.2 EXT')[0].specification,/Requires/);
  assert.match(matches(devices,'Doser 2.2 SA')[0].specification,/Integrated/);
  assert.equal(matches(devices,'auto feeder')[0].kind,'other');
  assert.equal(matches(devices,'ProfiLux 4')[0].model,'ProfiLux 4');
  assert.equal(matches(devices,'ProfiLux 4e')[0].model,'ProfiLux 4e');
});

test('nine disputed supplier names retain their uncertainty before saving', () => {
  const held=catalog.filter(p=>p.category==='livestock' && identityReviews[p.species]);
  assert.equal(held.length,9);
  for (const p of held) {
    const review=identityReviews[p.species];
    const result=inventoryCheck(p,{type:'reef',volumeGallons:300});
    const line=result.reasons[0];
    assert.ok(line.includes(p.species) && line.includes(review.reference));
    assert.ok(line.includes(({likely:'Possible match only',conflict:'Conflicting identification'})[review.status] ?? 'Name correction only'));
  }
});

test('edition 13 repairs same-count corruption and leaves edition 12 and owner data alone',async t=>{
  const sql=new DatabaseSync(':memory:');
  t.after(()=>sql.close());
  const db={execAsync:async s=>sql.exec(s),runAsync:async(s,...a)=>sql.prepare(s).run(...a),
    getAllAsync:async(s,...a)=>sql.prepare(s).all(...a)};
  sql.exec("CREATE TABLE equipment(name TEXT); INSERT INTO equipment VALUES('My feeder'); CREATE TABLE reference_profiles(edition INTEGER,category TEXT,name TEXT,payload TEXT,PRIMARY KEY(edition,category,name))");
  const old=catalog.filter(p=>p.category==='equipment' && p.manufacturer!=='GHL');
  sql.prepare("INSERT INTO reference_profiles SELECT 12,'equipment',json_extract(value,'$.name'),value FROM json_each(?)").run(JSON.stringify(old));
  assert.equal(edition,13);
  const fresh=await loadProfiles(db,'equipment');
  assert.equal(fresh.length,523);
  sql.exec("UPDATE reference_profiles SET payload='broken' WHERE edition=13 AND name='GHL ProfiLux 4'");
  assert.deepEqual(await loadProfiles(db,'equipment'),fresh);
  assert.equal(sql.prepare('SELECT count(*) AS n FROM reference_profiles WHERE edition=12').get().n,518);
  assert.equal(sql.prepare('SELECT name FROM equipment').get().name,'My feeder');
});
