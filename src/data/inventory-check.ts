import { tankmateWarnings } from './tankmates';
import type { Aquarium, Livestock } from '../domain/models';
import { catalog, type Hardware, type Profile } from './catalog';
import { tankAdvisory } from './compatibility';

type Tank = Pick<Aquarium, 'type' | 'volumeGallons'>;
type Draft = { name: string } & (
  | { category: 'livestock'; species: string; quantity?: number }
  | { category: 'equipment'; manufacturer: string; model: string }
);
const normalize = (value: string) => value.trim().replace(/\s+/g, ' ').toLowerCase();

// Only match complete identifiers. A partial search result is not a selection.
function identify(draft: Draft): Profile | undefined {
  const name = normalize(draft.name);
  const items = catalog.filter(item => item.category === draft.category);
  const named = items.find(item => normalize(item.name) === name);
  const identifier = normalize(draft.category === 'livestock' ? draft.species : draft.model);
  const candidates = items.filter(item => {
    if (item.category === 'livestock') {
      const scientific = normalize(item.species);
      return scientific === (identifier || name) || (!!item.aliases && normalize(item.aliases) === (identifier || name));
    }
    if (draft.category !== 'equipment') return false;
    const brand = normalize(draft.manufacturer);
    return (!brand || brand === normalize(item.manufacturer)) && normalize(item.model) === (identifier || name);
  });
  if (named && (!identifier || candidates.includes(named))) return named;
  return candidates.length === 1 ? candidates[0] : undefined;
}

export function equipmentWarnings(item: Hardware, tank: Tank) {
  const lines = [item.detail, ...(item.specification ?? '').split('\n')];
  const warnings: string[] = [];
  const fresh = ['freshwater', 'planted', 'pond'].includes(tank.type);
  const marine = ['reef', 'saltwater'].includes(tank.type);
  if (fresh && (lines.includes('Freshwater · No') || lines.includes('Aquarium Type · Saltwater'))) {
    warnings.push('This model is listed for marine use. Your aquarium is freshwater.');
  }
  if (marine && (lines.includes('Marine · No') || lines.includes('Aquarium Type · Freshwater'))) {
    warnings.push('This model is listed for freshwater use. Your aquarium is marine.');
  }

  // Accept only explicit aquarium sizes. Flow, power and dimensions have different units.
  const volume = tank.volumeGallons;
  for (const line of lines) {
    const range = / · (\d+)[–-](\d+) (?:US gal|Gallon Aquariums)$/.exec(line);
    const maximum = / · (?:Aquariums )?up to (\d+) US gal$/i.exec(line);
    const litres = /^Aquarium up to approx\. · (\d+)\s*l$/i.exec(line);
    const loads = /^Capacity · light load /i.test(line)
      ? Array.from(line.matchAll(/(\d+) US gal\b/g), m => Number(m[1])) : [];
    if (range && (volume < Number(range[1]) || volume > Number(range[2]))) {
      warnings.push(`This tank holds ${volume} US gal. The listed range is ${range[1]}–${range[2]} US gal.`);
    } else if (maximum && volume > Number(maximum[1])) {
      warnings.push(`This tank holds ${volume} US gal, above the listed maximum of ${maximum[1]} US gal.`);
    } else if (litres && volume * 3.785411784 > Number(litres[1])) {
      warnings.push(`This tank holds ${volume} US gal, above the approximate rating of ${litres[1]} L.`);
    } else if (loads.length && volume > Math.max(...loads)) {
      warnings.push(`This tank holds ${volume} US gal, above the highest listed capacity of ${Math.max(...loads)} US gal even at light load.`);
    }
  }
  return warnings;
}

export function inventoryCheck(draft: Draft, tank: Tank & { id?: string }, residents: readonly Livestock[] = []) {
  const item = identify(draft);
  if (!item) return null;
  const reasons = item.category === 'equipment' ? equipmentWarnings(item, tank)
    : [
      ...(tankAdvisory(item, tank.type, tank.volumeGallons)?.warnings ?? []),
      ...tankmateWarnings(item, tank.id ?? '', residents, draft.category === 'livestock' ? draft.quantity : 1),
    ];
  return reasons.length ? { name: item.name, reasons } : null;
}
