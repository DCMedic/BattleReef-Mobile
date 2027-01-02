const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { catalog, edition } = require('../src/data/catalog.ts');
const { loadProfiles, matches } = require('../src/data/reference.ts');
const { inventoryCheck } = require('../src/data/inventory-check.ts');

const fixtures = catalog.filter(p => p.category === 'equipment' && p.manufacturer === 'NooPsyche');
const byModel = model => fixtures.find(p => p.model === model);
const check = (model, type, volumeGallons) => inventoryCheck({
  category: 'equipment', name: 'My light', manufacturer: 'NooPsyche', model,
}, { type, volumeGallons });

test('NooPsyche fixtures are distinct searchable marine lighting profiles, not accessories', () => {
  assert.deepEqual(fixtures.map(p => p.model), ['K7 PRO IV', 'K7 PRO III', 'K7 V3 75W', 'K7 Mini']);
  const equipment = catalog.filter(p => p.category === 'equipment');
  for (const query of ['Noopsyche', 'Noo-Psyche']) {
    assert.equal(matches(equipment, query).filter(p => p.manufacturer === 'NooPsyche').length, 4);
  }
  for (const [query, model] of [
    ['K7 V4', 'K7 PRO IV'], ['K7 Pro 4', 'K7 PRO IV'], ['K7 V3 140W', 'K7 PRO III'],
    ['K7 V3 75W', 'K7 V3 75W'], ['K7mini', 'K7 Mini'], ['K7 Mini 60W', 'K7 Mini'],
  ]) assert.equal(matches(equipment, query)[0], byModel(model), query);
  for (const p of fixtures) {
    assert.equal(matches(catalog, p.name)[0], p);
    assert.equal(p.kind, 'lighting');
    assert.match(p.specification, /Aquarium Type · Saltwater/);
    assert.equal(new URL(p.source).protocol, 'https:');
    assert.equal(new URL(p.manufacturerSource).protocol, 'https:');
    assert.doesNotMatch(p.model, /shade|diffuser|gantry|bracket|adapter/i);
  }
});

test('model-specific source scope prevents transferring PRO IV specs to the V3 or Mini', () => {
  const iv = byModel('K7 PRO IV'), iii = byModel('K7 PRO III'),
    older = byModel('K7 V3 75W'), mini = byModel('K7 Mini');
  assert.match(iv.specification, /Power · 100 W \(storefront rating\)/);
  assert.match(iv.specification, /DC 24 V, 4 A/);
  assert.match(iv.specification, /AP connection only for PRO IV/);
  assert.match(iv.specification, /24 × 22 in/);
  assert.match(iv.specification, /6 independently controlled channels/);
  assert.match(iii.specification, /Power · 140 W/);
  assert.match(iii.specification, /Discontinued generation/);
  assert.doesNotMatch(iii.specification, /Power · 100 W|Fixture input · DC 24 V, 4 A/);
  assert.match(older.specification, /Power · 75 W/);
  assert.match(older.specification, /not established/);
  assert.doesNotMatch(older.specification, /AC input listed|Fixture dimensions ·/);
  assert.match(mini.specification, /Power · 60 W/);
  assert.match(mini.specification, /AP or separate 2\.4 GHz LAN/);
  assert.doesNotMatch(mini.specification, /AP connection only/);
});

test('NooPsyche lights warn for freshwater without mistaking watts, beam angle or coverage for aquarium volume', () => {
  for (const p of fixtures) {
    for (const type of ['freshwater','planted','pond']) {
      assert.match(check(p.model,type,50).reasons.join(' '), /freshwater/);
    }
    for (const gallons of [5,75,250,1500]) {
      assert.equal(check(p.model,'reef',gallons), null, p.model);
      assert.equal(check(p.model,'saltwater',gallons), null, p.model);
    }
  }
});

test('edition 13 upgrades an edition-11 cache and preserves all prior profiles and owned equipment', async t => {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  sql.exec(`CREATE TABLE reference_profiles (edition INTEGER NOT NULL, category TEXT NOT NULL, name TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(edition, category, name));
    CREATE TABLE equipment (name TEXT); INSERT INTO equipment VALUES ('My existing light'); PRAGMA user_version = 11`);
  const prior = catalog.filter(p => p.category === 'equipment' && !['GHL','NooPsyche'].includes(p.manufacturer));
  assert.equal(prior.length, 514);
  sql.prepare("INSERT INTO reference_profiles SELECT 11, 'equipment', json_extract(value, '$.name'), value FROM json_each(?)").run(JSON.stringify(prior));
  const db = {
    execAsync: async s => sql.exec(s),
    runAsync: async (s,...args) => sql.prepare(s).run(...args),
    getAllAsync: async (s,...args) => sql.prepare(s).all(...args),
  };
  assert.equal(edition, 13);
  const found = await loadProfiles(db, 'equipment');
  assert.equal(found.length, 523);
  assert.deepEqual(found.filter(p => p.manufacturer === 'NooPsyche').map(p => p.name).sort(), fixtures.map(p => p.name).sort());
  for (const item of prior) assert.deepEqual(found.find(p => p.name === item.name), item);
  assert.equal(found.filter(p => p.manufacturer === 'LifeReef').length,14);
  assert.equal(sql.prepare('SELECT count(*) AS n FROM reference_profiles WHERE edition=11').get().n,514);
  assert.equal(sql.prepare('SELECT name FROM equipment').get().name,'My existing light');
  assert.equal(sql.prepare('PRAGMA user_version').get().user_version,11);
  assert.deepEqual(await loadProfiles(db, 'equipment'), found);
});
