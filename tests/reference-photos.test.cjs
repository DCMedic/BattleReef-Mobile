const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {catalog} = require('../src/data/catalog.ts');

test('all bundled reference photos exist, have unique content, supported license credits and catalog taxa', () => {
  const root = path.resolve(__dirname, '..');
  const source = fs.readFileSync(path.join(root, 'src/data/reference-photos.ts'), 'utf8');
  const doc = fs.readFileSync(path.join(root, 'docs/reference-library.md'), 'utf8');
  const records = [...source.matchAll(/^  ['"](.+)['"]: \{\n\s+image: require\('\.\.\/\.\.\/([^']+)'\), ratio: (\d+)\/(\d+),\n\s+title: (.+), author: (.+),\n\s+license: '([^']+)', terms: '([^']+)',/gm)];
  assert.equal(records.length, 1334);
  const taxa = new Set(catalog.filter(p => p.category === 'livestock').map(p => p.species));
  const illustrated = new Set(records.map(row => row[1]));
  assert.equal(illustrated.size, 1111);
  assert.equal(catalog.filter(p => p.category === 'livestock' && illustrated.has(p.species)).length,1168);
  const missing = catalog.filter(p => p.category === 'livestock' && !illustrated.has(p.species));
  assert.equal(records.filter(row => row[1] === 'Protoreaster linckii').length,2);
  const queue = fs.readFileSync(path.join(root,'docs/photo-review.md'),'utf8');
  assert.equal(missing.length,332);
  for (const item of missing) assert.ok(queue.includes('| ' + item.name + ' | ' + item.species + ' |'),item.name);
  for (const label of ['Pavona decussatus','Linckia teres','Paragobius lacunicolus','Euphyllia parancora','Paracentropyge colini'])
    assert.ok(!illustrated.has(label));
  const hashes = new Set(), files = new Set();
  for (const [, taxon, file, width, height, title, author, license, terms] of records) {
    assert.ok(taxa.has(taxon), taxon);
    assert.ok(Number(width) >= 120 && Number(height) >= 100, taxon);
    assert.ok(title.length > 2 && author.length > 2, taxon);
    assert.match(license, /^(CC BY(?:-SA)? (?:[1-4]\.0|2\.5)|CC0)$/);
    assert.match(terms, /^https:\/\/creativecommons\.org\//);
    assert.match(file, /^assets\/reference\/[a-z0-9-]+\.jpg$/);
    assert.ok(!files.has(file), file); files.add(file);
    const bytes = fs.readFileSync(path.join(root, file));
    assert.equal(bytes.subarray(0, 2).toString('hex'), 'ffd8', file);
    const digest = crypto.createHash('sha256').update(bytes).digest('hex');
    assert.ok(!hashes.has(digest), file); hashes.add(digest);
    if (title.startsWith('"https:')) {
      const url = JSON.parse(title);
      const supplemental = [
        'https://aquariumplantdb.com/photos/11/',
        'https://aquariumplantdb.com/photos/16/',
        'https://www.flickr.com/photos/19731486@N07/6181916893',
      ];
      if (!supplemental.includes(url)) assert.match(url,/^https:\/\/www\.(?:inaturalist\.org\/photos|gbif\.org\/occurrence)\/\d+$/);
      assert.ok(doc.includes('[' + taxon + '](' + url + ')'));
    }
    assert.ok(doc.includes(`[${taxon}]`), `No documentation credit: ${taxon}`);
  }
});
