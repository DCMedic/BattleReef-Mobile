import type { SQLiteDatabase } from 'expo-sqlite';
import type { AquariumType } from '../domain/models';
import { catalog, edition, type Profile } from './catalog';

// Independent of the aquarium schema and exports. One statement publishes an
// edition atomically. Search a small category snapshot without SQL per keystroke.
export async function loadProfiles(db: SQLiteDatabase, category: Profile['category']): Promise<Profile[]> {
  await db.execAsync(`CREATE TABLE IF NOT EXISTS reference_profiles (
    edition INTEGER NOT NULL, category TEXT NOT NULL, name TEXT NOT NULL, payload TEXT NOT NULL,
    PRIMARY KEY(edition, category, name))`);
  const seed = catalog.filter(item => item.category === category);
  const read = () => db.getAllAsync<{ name: string; payload: string }>(
    'SELECT name, payload FROM reference_profiles WHERE edition = ? AND category = ? ORDER BY name', edition, category);
  // A correct row count alone cannot detect stale guidance or a swapped profile.
  const expected = new Map(seed.map(item => [item.name, JSON.stringify(item)]));
  const valid = (rows: {name: string; payload: string}[]) =>
    rows.length === seed.length && rows.every(row => expected.get(row.name) === row.payload);
  let rows = await read();
  if (!valid(rows)) {
    // Keep the bind count constant even on SQLite builds with a 999-variable limit.
    await db.runAsync(`INSERT OR REPLACE INTO reference_profiles (edition, category, name, payload)
      SELECT ?, ?, json_extract(value, '$.name'), value FROM json_each(?)`,
      edition, category, JSON.stringify(seed));
    rows = await read();
  }
  // Ignore unexpected cache keys. Never delete inventory or use unchecked payloads.
  return valid(rows) ? rows.map(row => JSON.parse(row.payload) as Profile) : seed;
}

const normalize = (text: string) => text.normalize('NFKD').toLowerCase()
  .replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const compact = (text: string) => text.replace(/ /g, '');

function near(a: string, b: string) {
  if (a.length < 4 || /\d/.test(a + b) || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i + Number(a.length > b.length)) === b.slice(i + Number(b.length > a.length));
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2));
}

export function matches(items: readonly Profile[], query: string, tank?: AquariumType) {
  const q = normalize(query);
  if (!q) return [];
  const habitat = tank === 'reef' || tank === 'saltwater' ? 'Marine' :
    tank === 'planted' || tank === 'freshwater' || tank === 'pond' ? 'Freshwater' : null;
  const needle = compact(q);
  const terms = q.split(' ');
  return items.flatMap(item => {
    const keys = [item.name, item.aliases, item.kind, ...(item.category === 'livestock'
      ? [item.species, item.habitat] : [item.model, item.manufacturer, item.detail.replace(/[0-9]/g, ' ')])].map(normalize);
    const flat = keys.map(compact);
    const words = keys.join(' ').split(' ');
    // Model codes such as MP-40 must match one contiguous code. Do not
    // combine 'mp' from 'pump' and '40' from an unrelated flow rating.
    if (/^[a-z]{1,4} ?[0-9]+[a-z]*$/.test(q) && item.category === 'equipment' &&
        !flat.some(k => k.includes(needle))) return [];
    const score = keys[0] === q ? 7 : flat.includes(needle) ? 6 : flat.some(k => k.startsWith(needle)) ? 5 :
      words.includes(q) ? 4 : flat.some(k => k.includes(needle)) ? 3 :
      terms.every(t => words.some(w => w.startsWith(t)) || flat.some(k => k.includes(t))) ? 2 :
      terms.every(t => words.some(w => w.startsWith(t) || near(t, w))) ? 1 : 0;
    const relevant = item.category === 'livestock' && item.habitat === habitat;
    return score ? [{ item, rank: score * 2 + Number(relevant) }] : [];
  }).sort((a,b) => b.rank - a.rank || a.item.name.localeCompare(b.item.name)).map(row => row.item);
}
