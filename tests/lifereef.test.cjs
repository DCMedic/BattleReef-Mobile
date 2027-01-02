const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { catalog, edition } = require('../src/data/catalog.ts');
const { loadProfiles, matches } = require('../src/data/reference.ts');
const { inventoryCheck } = require('../src/data/inventory-check.ts');

const models = [
  'SVS2-24', 'VS2-24', 'HVS2-24', 'VS3-24', 'SVS3-24', 'HVS3-24',
  'VS3-30', 'SVS3-30', 'VS3-36', 'SVS3-36', 'VS3-48', 'VS3-60', 'VS3-72',
  'Shorty 20',
];
const life = catalog.filter(p => p.category === 'equipment' && p.manufacturer === 'LifeReef');
const byModel = model => life.find(p => p.model === model);
const check = (model, volumeGallons, type = 'reef') => inventoryCheck({
  category: 'equipment', name: 'My skimmer', manufacturer: 'LifeReef', model,
}, { type, volumeGallons });

test('all 13 standard LifeReef skimmers and the Shorty variant are searchable, attributed filtration profiles', () => {
  assert.deepEqual(life.map(p => p.model), models);
  assert.equal(matches(life, 'lifereef').length, 14);
  assert.equal(matches(life, 'protein skimmer').length, 14);
  for (const model of models) {
    const p = byModel(model);
    assert.equal(matches(catalog, model)[0], p);
    assert.equal(matches(catalog, 'LifeReef ' + model)[0], p);
    assert.equal(p.kind, 'filtration');
    assert.equal(p.source, 'https://www.lifereef.com/venturi.html');
    assert.match(p.specification, /Aquarium Type · Saltwater/);
    assert.match(p.detail, /Venturi protein skimmer/);
    if (model.endsWith('-24')) {
      assert.match(p.specification, /up to 250 US gal\n/);
      assert.match(p.specification, /900 US gal\/h/);
    } else if (model !== 'Shorty 20') {
      assert.match(p.specification, /1100 US gal\/h/);
    }
  }
  assert.equal(matches(catalog, 'svs3 36')[0], byModel('SVS3-36'));
  assert.match(byModel('HVS2-24').specification, /Rear clearance · 7 in/);
  assert.match(byModel('HVS3-24').specification, /Rear clearance · 8 in/);
  assert.match(byModel('SVS2-24').specification, /8 × 12 in/);
  assert.match(byModel('VS2-24').specification, /7 × 18 in/);
  assert.match(byModel('VS3-30').specification, /250–400 US gal/);
  assert.match(byModel('SVS3-36').specification, /400–600 US gal/);
  for (const [model, rating] of [['VS3-48',500],['VS3-60',700]]) {
    assert.ok(byModel(model).specification.includes(rating + ' US gal (nominal)'));
    assert.match(byModel(model).specification, /Mazzei venturi standard/);
  }
  assert.match(byModel('VS3-72').specification, /1500\+ US gal/);
  assert.match(byModel('Shorty 20').specification, /Height · 20 in/);
  assert.doesNotMatch(byModel('Shorty 20').specification, /Minimum pump rating|Manufacturer system rating/);
});

test('LifeReef selections preserve existing compatibility warning semantics and never treat pump flow as tank volume', () => {
  assert.match(check('SVS2-24', 251).reasons.join(' '), /250 US gal/);
  assert.equal(check('SVS2-24', 250), null);
  assert.match(check('HVS3-24', 75, 'freshwater').reasons.join(' '), /freshwater/);
  assert.match(check('VS3-30', 249).reasons.join(' '), /250–400 US gal/);
  assert.equal(check('VS3-30', 250), null);
  assert.equal(check('VS3-30', 400), null);
  assert.match(check('SVS3-36', 601).reasons.join(' '), /400–600 US gal/);
  assert.equal(check('VS3-48', 500), null);
  assert.equal(check('VS3-72', 1800), null);
  assert.equal(check('Shorty 20', 75), null);
});

test('current edition seeds an existing edition-10 database offline without modifying owned equipment', async t => {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  sql.exec(`CREATE TABLE reference_profiles (edition INTEGER NOT NULL, category TEXT NOT NULL, name TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(edition, category, name));
    CREATE TABLE equipment (name TEXT); INSERT INTO equipment VALUES ('My original skimmer'); PRAGMA user_version = 11`);
  const previous = catalog.filter(p => p.category === 'equipment' && !['GHL','LifeReef','NooPsyche'].includes(p.manufacturer));
  sql.prepare("INSERT INTO reference_profiles SELECT 10, 'equipment', json_extract(value, '$.name'), value FROM json_each(?)").run(JSON.stringify(previous));
  const db = {
    execAsync: async s => sql.exec(s),
    runAsync: async (s,...args) => sql.prepare(s).run(...args),
    getAllAsync: async (s,...args) => sql.prepare(s).all(...args),
  };
  assert.equal(edition, 13);
  const result = await loadProfiles(db, 'equipment');
  assert.equal(result.length, 523);
  assert.equal(result.filter(p => p.manufacturer === 'LifeReef').length, 14);
  assert.deepEqual(await loadProfiles(db, 'equipment'), result);
  assert.equal(sql.prepare('SELECT count(*) AS n FROM reference_profiles WHERE edition=10').get().n, 500);
  assert.deepEqual(sql.prepare('SELECT name FROM equipment').get().name, 'My original skimmer');
  assert.equal(sql.prepare('PRAGMA user_version').get().user_version, 11);
});
