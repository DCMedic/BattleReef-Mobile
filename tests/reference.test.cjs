const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { catalog, edition } = require('../src/data/catalog.ts');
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
    assert.equal(first.length,category === 'livestock' ? 1500 : 500);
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
  assert.equal(new Set(catalog.map(p => p.name)).size,2000);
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
  const entries = catalog.filter(p => p.habitat === 'Marine' && p.source.startsWith('https://www.liveaquaria.com/products/'));
  assert.equal(new Set(entries.map(p => p.source)).size,566);
  assert.ok(entries.every(p => p.habitat === 'Marine' && p.care.url.startsWith('https://')));
  for (const [kind,count] of [['fish',235],['coral',225],['invertebrate',106]]) {
    assert.equal(entries.filter(p => p.kind === kind).length,count);
  }
  assert.match(matches(entries,'Acanthurus achilles')[0].care.text,/Expert Only/);
  assert.match(matches(entries,'Foxface Lo')[0].care.text,/Venomous/);
  assert.equal(matches(entries,'Ricordea yuma')[0].care.scope,'Trade variety');
  assert.equal(matches(entries,'Lysmata debelius')[0].name,'Blood Red Fire Shrimp');
  assert.match(matches(catalog,'Tidal 110')[0].specification,/450 US gal/);
});

test('retailer models retain source, model ratings and independent care references', () => {
  const models = catalog.filter(p => p.source.startsWith('https://www.bulkreefsupply.com/'));
  assert.equal(models.length,270);
  assert.equal(new Set(models.map(p => p.source)).size,270);
  assert.ok(models.every(p => p.category === 'equipment' && p.specification && p.detail));
  assert.match(matches(models,'Orbit 4')[0].specification,/45W/);
  assert.match(matches(models,'HI772')[0].detail,/Alkalinity/);
  assert.match(matches(models,'Reefer DC 300')[0].specification,/heavy load 80 US gal/);
  for (const term of ['Siganus spinus', 'Meiacanthus bundoon']) {
    const item = matches(catalog,term)[0];
    assert.match(item.care.text,/Venomous/);
    assert.notEqual(item.care.url,item.source);
  }
});

test('safety source corrections and verified manufacturer links are separately attributed', () => {
  for (const species of ['Doryrhamphus excisus', 'Hippocampus zosterae', 'Hippocampus erectus']) {
    const p = catalog.find(p => p.species === species);
    assert.ok(p);
    assert.doesNotMatch(p.care.text, /^Venomous\n/);
    assert.match(p.care.url, /fishbase/);
    assert.match(p.source, /liveaquaria/);
  }
  for (const p of catalog.filter(p => /^(Zoanthus|Palythoa|Protopalythoa) /.test(p.species || ''))) {
    assert.match(p.care.text, /palytoxin/i);
    assert.match(p.care.url, /cdc\.gov/);
  }
  for (const [term, domain] of [['Orbit 4', 'aquaillumination.com'], ['HI772', 'hannainst.com'], ['Reefer DC 300', 'redseafish.com']]) {
    const p = matches(catalog, term)[0];
    assert.ok(p.manufacturerSource.includes(domain));
    assert.ok(p.source.includes('bulkreefsupply.com'));
  }
});

test('2,000-row scale exercise uses three parameters and indexed category reads', t => {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  sql.exec('CREATE TABLE reference_profiles (edition INTEGER NOT NULL, category TEXT NOT NULL, name TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(edition, category, name))');
  const samples = catalog;
  const start = performance.now();
  for (const category of ['livestock', 'equipment']) {
    sql.prepare("INSERT OR REPLACE INTO reference_profiles (edition, category, name, payload) SELECT ?, ?, json_extract(value, '$.name'), value FROM json_each(?)")
      .run(edition, category, JSON.stringify(samples.filter(p => p.category === category)));
  }
  assert.equal(sql.prepare('SELECT count(*) AS n FROM reference_profiles').get().n, 2000);
  const plan = sql.prepare('EXPLAIN QUERY PLAN SELECT payload FROM reference_profiles WHERE edition = ? AND category = ? ORDER BY name').all(edition,'livestock');
  assert.ok(plan.some(row => /INDEX/i.test(row.detail)));
  const seeded = performance.now() - start;
  const times = [];
  for (const query of ['Clark', 'MP40', 'shrimp', 'Acropora', 'HI772', 'Orbit 4', 'zzzzzzz']) {
    const at = performance.now(); matches(samples, query); times.push(performance.now() - at);
  }
  t.diagnostic(`2,000-row catalog seed: ${seeded.toFixed(1)}ms; search max: ${Math.max(...times).toFixed(1)}ms on host (not device SLA)`);
});

test('edition 10 identifies measurements, source scope and synonyms without hiding exact names', () => {
  assert.equal(edition,10);
  const normalized = catalog.map(p => p.name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,''));
  assert.equal(new Set(normalized).size,2000);
  const records = catalog.filter(p => p.care?.scope === 'FishBase species record');
  assert.equal(records.length,403);
  assert.equal(new Set(records.map(p => p.species)).size,403);
  assert.equal(records.filter(p => p.aliases).length,36);
  for (const row of records) {
    assert.match(row.source,/^https:\/\/www\.fishbase\.se\/summary\//);
    assert.match(row.care.text,/cm \((standard|total|fork) length\)/);
  }
  assert.equal(matches(records,'Corydoras agassizii')[0].species,'Brochis agassizii');
  assert.equal(matches(catalog,'Acropora tenuis')[0].name,'Acropora tenuis');
  assert.ok(matches(catalog,'Ctenoides scaber').some(row => row.species === 'Lima scabra'));
  assert.equal(catalog.filter(p => p.manufacturerSource).length,14);
  assert.match(matches(catalog,'HI782')[0].manufacturerSource,/hannainst\.com/);
});

test('edition 10 taxonomy, manufacturer and supplier evidence stays scoped', () => {
  const { compatibilityFacts } = require('../src/data/compatibility.ts');
  const animals = catalog.filter(p => p.category === 'livestock');
  for (const [kind, count] of Object.entries({fish:700,coral:350,invertebrate:250,plant:200}))
    assert.equal(animals.filter(p => p.kind === kind).length,count);
  const taxa = animals.filter(p => p.care.scope === 'WoRMS identification');
  assert.equal(new Set(taxa.map(p => p.source)).size,263);
  assert.ok(taxa.every(p => !compatibilityFacts(p)));
  assert.equal(animals.filter(p => p.care.text.includes('Possible registry match')).length,4);
  const hardware = catalog.filter(p => p.manufacturer === 'EHEIM');
  assert.equal(new Set(hardware.map(p => p.source)).size,126);
  assert.ok(hardware.every(p => p.source.startsWith('https://eheim.com/') && p.specification));
  assert.match(hardware.find(p => p.model === 'classic 350').specification,/620 l/);
  const facts = animals.map(compatibilityFacts).filter(Boolean);
  assert.equal(facts.length,566);
  assert.equal(facts.filter(p => p.reef === null).length,183);
  assert.equal(facts.filter(p => p.minimumUSGallons != null).length,262);
  assert.ok(facts.every(p => p.advisoryOnly));
  assert.ok(facts.some(p => p.reef === 'Juvenile: Yes; Adult: No'));
  const tang = animals.find(p => p.name === 'Achilles Tang');
  assert.equal(compatibilityFacts(tang).minimumUSGallons,180);
  assert.equal(compatibilityFacts({...tang,species:'Other'}),null);
});

test('tank advisories preserve uncertainty, stage, boundaries and aquarium context', () => {
  const { tankAdvisory } = require('../src/data/compatibility.ts');
  const tang = catalog.find(p => p.name === 'Achilles Tang');
  const original = JSON.stringify(tang);
  assert.match(tankAdvisory(tang,'reef',75).text,/75 US gal, below .*180 US gal/);
  for (const v of [180,181]) assert.doesNotMatch(tankAdvisory(tang,'reef',v).text,/below/);
  for (const v of [0,-1,Infinity,NaN,undefined]) assert.match(tankAdvisory(tang,'reef',v).text,/Verify tank volume/);
  for (const t of ['planted','pond','freshwater']) {
    const a = tankAdvisory(tang,t,75);
    assert.match(a.text,/Verify the habitat/);
    assert.doesNotMatch(a.text,/reef compatible/);
  }
  for (const t of ['custom','quarantine','aquaculture',undefined])
    assert.match(tankAdvisory(tang,t,200).text,/does not specify salinity/);
  assert.match(tankAdvisory(catalog.find(p => p.name === 'Neon Tetra'),'saltwater',75).text,/Freshwater profile/);
  const reef = catalog.filter(p => p.category === 'livestock').map(p => tankAdvisory(p,'reef',75)?.text ?? '');
  assert.equal(reef.filter(t => t.includes('advises caution')).length,91);
  assert.equal(reef.filter(t => t.includes('unsuitable for reefs')).length,38);
  assert.equal(reef.filter(t => t.includes('adults as unsuitable')).length,1);
  assert.ok(reef.some(t => t.includes('unverified')));
  assert.equal(JSON.stringify(tang),original);
});

test('care evidence distinguishes group advice, environment, diet and registry identity', () => {
  const { careContext } = require('../src/data/care-context.ts');
  const stock = catalog.filter(p => p.category === 'livestock');
  const guidance = stock.map(careContext).filter(Boolean);
  assert.equal(guidance.length,666);
  assert.equal(guidance.filter(p => p.scope === 'Group care').length,524);
  assert.equal(guidance.filter(p => p.environment).length,351);
  assert.equal(guidance.filter(p => p.diet).length,106);
  assert.ok(guidance.every(p => p.text && new URL(p.url).protocol === 'https:'));
  assert.match(careContext(stock.find(p => p.species === 'Abramites hypselonotus')).environment,/23–27 °C/);
  assert.match(careContext(stock.find(p => p.species === 'Acropora anthocercis')).url,/acropora-coral-care/);
  assert.match(stock.find(p => p.species === 'Echinaster echinophorus').care.text,/GBIF accepted name/);
  assert.match(stock.find(p => p.species === 'Astraea tecta').care.text,/doubtful/);
  assert.match(stock.find(p => p.species === 'Linckia teres').care.text,/uncertain/);
});

test('edition 10 uses exact species links and keeps unconfirmed names out of positive advice', () => {
  const { speciesEvidence } = require('../src/data/species-evidence.ts');
  const { tankAdvisory } = require('../src/data/compatibility.ts');
  const stock = catalog.filter(p => p.category === 'livestock');
  const rows = stock.map(speciesEvidence).filter(Boolean);
  assert.equal(rows.length,373);
  assert.equal(rows.filter(x => x.example).length,95);
  assert.equal(rows.filter(x => x.guideUrl).length,365);
  for (const row of rows) {
    if (row.example) assert.ok(['aquaticarts.com','www.liveaquaria.com'].includes(new URL(row.listingUrl).hostname));
    if (row.guideUrl) assert.ok(["animaldiversity.org", "flipaquatics.com", "mosaicmacros.com", "reefapp.net", "regenplex.com", "static.coral.org", "tidalgardens.com", "www.aqua-imports.com", "www.aquariumglaser.de", "www.einrichtungsbeispiele.de", "www.fishkeeper.co.uk", "www.fishkeeping.co.uk", "www.foraquarist.com", "www.nativefish.asn.au", "www.practicalfishkeeping.co.uk", "www.reeflex.net", "www.saltcorner.com", "www.saltyunderground.com", "www.seriouslyfish.com", "www.tfhmagazine.com", "www.wildfishtanks.com"].includes(new URL(row.guideUrl).hostname));
  }
  const { careContext } = require('../src/data/care-context.ts');
  const baseline = stock.filter(p => careContext(p)?.scope === 'Water quality only');
  assert.equal(baseline.length,142);
  assert.equal(baseline.filter(p => speciesEvidence(p)?.example).length,29);
  const notes = baseline.filter(p => !speciesEvidence(p)?.example);
  assert.equal(notes.length,113);
  for (const p of notes) {
    const row = speciesEvidence(p);
    assert.ok(row?.note?.trim() && row.guide && row.guideUrl.startsWith('https://'),p.species);
  }
  assert.match(speciesEvidence(notes.find(p => p.species === 'Acanthastrea brevis')).note,/Group guidance/);
  assert.match(speciesEvidence(notes.find(p => p.species === 'Neogonodactylus oerstedii')).note,/Identity caution/);
  const bella = matches(stock,'Valenciennea bella').find(p => p.name === 'Bella Goby');
  assert.equal(bella.species,'Valencienna bella');
  assert.match(bella.care.text,/WoRMS accepted name · Valenciennea bella/);
  assert.match(tankAdvisory(bella,'reef',5).text,/below/);
  const violet = stock.find(p => p.species === 'Gobioides broussonnetii');
  assert.match(tankAdvisory(violet,'freshwater',75).text,/salinities/);
  assert.doesNotMatch(tankAdvisory(violet,'freshwater',75).text,/Verify the habitat/);
  const urchin = matches(stock,'Heterocentrotus mamillatus')[0];
  assert.equal(urchin.species,'Heterocentrotus mammilatus');
  assert.match(urchin.care.text,/SeaLifeBase accepted name/);
  assert.match(tankAdvisory(urchin,'reef',75).text,/unsuitable/);
  const { identityReviews } = require('../src/data/registry-edition.ts');
  const held = stock.filter(p => identityReviews[p.species]);
  assert.equal(held.filter(p => p.care.text.includes('Reference name ·')).length,4);
  assert.equal(held.filter(p => p.care.text.includes('Conflicting identification')).length,1);
  for (const item of held) {
    const review = identityReviews[item.species];
    assert.equal(new URL(review.source).protocol,'https:');
    assert.ok(item.care.text.includes(review.basis) && item.care.text.includes(review.reference));
    assert.ok(matches(stock,item.species).includes(item));
    if (['spelling','synonym'].includes(review.status)) {
      assert.ok(matches(stock,review.reference).includes(item));
    } else {
      assert.ok(!item.aliases.includes(review.reference));
    }
    assert.doesNotMatch(tankAdvisory(item,'reef',500).text,/lists this animal as reef compatible/);
  }
  assert.equal(held.length,9);
  for (const item of held) {
    const a = tankAdvisory(item,'reef',5);
    assert.match(a.text,/Confirm the species/);
    assert.doesNotMatch(a.text,/lists this animal as reef compatible/);
    assert.equal(speciesEvidence(item),undefined);
  }
  assert.match(tankAdvisory(stock.find(p => p.name === 'Panda Goby'),'reef',5).text,/below/);
});
