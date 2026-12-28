const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { catalog } = require('../src/data/catalog.ts');
const { loadProfiles, matches } = require('../src/data/reference.ts');

test('offline seed is repeatable, repairs missing entries and keeps inventory separate', async t => {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  const db = {
    execAsync: async s => sql.exec(s),
    runAsync: async (s,...values) => sql.prepare(s).run(...values),
    getAllAsync: async (s,...values) => sql.prepare(s).all(...values),
  };
  sql.exec("CREATE TABLE livestock(name TEXT); INSERT INTO livestock VALUES ('My fish'); PRAGMA user_version = 11");
  for (const category of ['livestock', 'equipment']) {
    const first = await loadProfiles(db,category);
    assert.equal(first.length,category === 'livestock' ? 396 : 104);
    assert.ok(first.every(p => p.category === category && p.source.startsWith('https://')));
    assert.deepEqual(await loadProfiles(db,category),first);
    sql.prepare('DELETE FROM reference_profiles WHERE name = ?').run(first[0].name);
    assert.deepEqual(await loadProfiles(db,category),first);
  }
  assert.equal(sql.prepare('SELECT name FROM livestock').get().name,'My fish');
  assert.equal(sql.prepare('PRAGMA user_version').get().user_version,11);
});

test('scientific names, aliases, punctuation, typos and model fragments', () => {
  const stock = catalog.filter(p => p.category === 'livestock');
  const gear = catalog.filter(p => p.category === 'equipment');
  for (const term of ['Clark', 'Clárk’s', 'amphiprion clarkii', 'clakrii', 'clarkii clownfsh'])
    assert.equal(matches(stock,term)[0].species,'Amphiprion clarkii');
  for (const term of ['MP-40','mp 40','EcoTech mp40','mp40wqd','40 QD'])
    assert.equal(matches(gear,term)[0].model,'VorTech MP40 QD');
  assert.equal(matches(gear,'MP-40').length,1);
  assert.deepEqual(matches(gear,'MP-41'),[]);
  assert.equal(matches(gear,'Sicce 9.0')[0].model,'Syncra SDC 9.0');
  assert.equal(matches(stock,'shrimp','reef')[0].habitat,'Marine');
  assert.equal(matches(stock,'shrimp','planted')[0].habitat,'Freshwater');
  for (const term of ['mp41','zzz',' %_ ', 'clownfish']) assert.deepEqual(matches(gear,term),[]);
  assert.deepEqual(matches(stock,'MP40'),[]);
  for (const item of catalog) assert.equal(matches(catalog,item.name)[0],item);
});

test('source coverage, plant cultivars and model-specific ratings', () => {
  const find = name => catalog.find(p => p.name === name);
  assert.equal(new Set(catalog.map(p => p.name)).size,500);
  for (const item of catalog) {
    assert.equal(new URL(item.source).protocol,'https:');
    if (item.category === 'livestock') assert.ok(item.care?.text,item.name);
    if (item.care) assert.equal(new URL(item.care.url).protocol,'https:');
  }
  assert.equal(find('Clarkii Clownfish').care.scope,'Group guidance');
  assert.match(find("Anubias barteri 'Petite'").care.text,/Light demand · Low/);
  assert.match(find('Sicce Syncra SDC 9.0').specification,/9000 L\/h/);
  assert.match(find('EcoTech Marine VorTech MP40 QD').specification,/MP40mQD.*5000/);
  assert.equal(matches(catalog,'FX6')[0].model,'FX6');
});

test('marine entries retain supplier scope, care flags and distinct varieties', () => {
  const entries = catalog.filter(p => p.source.startsWith('https://www.liveaquaria.com/products/'));
  assert.equal(new Set(entries.map(p => p.source)).size,200);
  assert.ok(entries.every(p => p.habitat === 'Marine' && p.care.url === p.source));
  for (const [kind,count] of [['fish',75],['coral',75],['invertebrate',50]]) {
    assert.equal(entries.filter(p => p.kind === kind).length,count);
  }
  assert.match(matches(entries,'Acanthurus achilles')[0].care.text,/Expert Only/);
  assert.match(matches(entries,'Foxface Lo')[0].care.text,/Venomous/);
  assert.equal(matches(entries,'Ricordea yuma')[0].care.scope,'Trade variety');
  assert.equal(matches(entries,'Lysmata debelius')[0].name,'Blood Red Fire Shrimp');
  assert.match(matches(catalog,'Tidal 110')[0].specification,/450 US gal/);
});
