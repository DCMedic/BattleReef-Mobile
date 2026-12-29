import type { Livestock } from '../domain/models';
import { catalog, type Animal } from './catalog';
import { identityReviews } from './registry-edition';

const key = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');
// Null marks ambiguous identifiers. Varieties of one species share pair rules.
const identities = new Map<string, string | null>();
for (const item of catalog) {
  if (item.category !== 'livestock') continue;
  for (const label of [item.species, item.name, item.aliases]) {
    if (!label) continue;
    const id = key(label);
    const prior = identities.get(id);
    identities.set(id, prior === undefined || prior === item.species ? item.species : null);
  }
}

// Evidence and scope are documented in docs/build-5-device-acceptance.md.
const clown = (s: string) => /^(Amphiprion |Premnas biaculeatus$)/.test(s);
const betta = 'Betta splendens';
const bettaRisk = 'Male bettas may fight. Verify sex and housing before combining them.';
const clownRisk = 'More than two clownfish may fight over territory.';
function risk(a: string, b: string) {
  if (a === 'Acanthurus achilles' && /^(Acanthurus|Zebrasoma|Ctenochaetus|Naso|Paracanthurus) /.test(b))
    return 'Achilles Tangs may attack other surgeonfish.';
  if (a === 'Zebrasoma xanthurum' && b.startsWith('Zebrasoma '))
    return 'Purple Tangs may attack similarly shaped Zebrasoma tangs.';
  if (clown(a) && clown(b) && a !== b)
    return 'Different clownfish species may fight over territory.';
  if (a === 'Hymenocera elegans' && /^(Linckia|Fromia|Protoreaster|Archaster|Astropecten|Nardoa|Iconaster|Echinaster|Culcita|Goniodiscaster) /.test(b))
    return 'Harlequin Shrimp feed on sea stars.';
  if (a === 'Pterois antennata' && /^(Lysmata|Thor|Ancylomenes|Periclimenes|Rhynchocinetes) /.test(b))
    return 'Antennata Lionfish may eat small shrimp.';
  if (a === betta && b === betta) return bettaRisk;
}

export function tankmateWarnings(item: Animal, tankId: string, residents: readonly Livestock[], quantity = 1) {
  const candidate = item.species;
  if (!tankId || identityReviews[candidate] || item.kind === 'plant') return [];
  const reasons = new Set<string>();
  const sameClowns: string[] = [];
  let total = quantity;
  if (quantity > 1) {
    const concern = risk(candidate, candidate);
    if (concern) reasons.add('New group · ' + concern);
  }
  for (const resident of residents) {
    if (resident.aquariumId !== tankId || resident.status !== 'active' || !(resident.quantity > 0) || resident.kind === 'plant') continue;
    const species = identities.get(key(resident.species?.trim() || resident.name));
    if (!species || identityReviews[species]) continue;
    const label = resident.name + (resident.quantity > 1 ? ' × ' + resident.quantity : '');
    const concern = risk(candidate, species) ?? risk(species, candidate);
    if (concern) reasons.add(label + ' · ' + concern);
    if (clown(candidate) && species === candidate) {
      total += resident.quantity;
      sameClowns.push(label);
    }
  }
  if (clown(candidate) && total > 2) reasons.add((sameClowns.join(', ') || 'New group') + ' · ' + clownRisk);
  return [...reasons];
}
