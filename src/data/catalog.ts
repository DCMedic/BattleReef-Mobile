import type { EquipmentKind, LivestockKind } from '../domain/models';

import { additionalCare, fish, guidance, plants, type Care } from './reference-edition';
import { marine } from './marine-edition';
import { fishBase } from './fishbase-edition';
import { retail } from './retail-edition';

import { identityReviews, registry } from './registry-edition';
import { cultivars, eheim } from './supplier-edition';
import { lifereef } from './lifereef-edition';
import { noopsyche } from './noopsyche-edition';

import { ghl } from './ghl-edition';

export const edition = 13;
export const reviewed = '2027-01-02';

type Identity = { name: string; aliases: string; source: string };
export type Animal = Identity & {
  category: 'livestock'; species: string; kind: LivestockKind; habitat: 'Marine' | 'Freshwater'; care?: Care;
};
export type Hardware = Identity & {
  category: 'equipment'; manufacturer: string; model: string; kind: EquipmentKind; detail: string; specification?: string; manufacturerSource?: string;
};
export type Profile = Animal | Hardware;

const husbandry: Partial<Record<string, Care>> = {
  'Amphiprion clarkii': guidance.clown,
  'Amphiprion percula': guidance.clown,
  'Amphiprion ocellaris': guidance.clown,
  'Zebrasoma flavescens': guidance.yellow,
  'Paracanthurus hepatus': guidance.blue,
  'Paracheirodon innesi': guidance.tetra,
  'Paracheirodon axelrodi': guidance.tetra,
  'Betta splendens': guidance.betta,
  'Poecilia reticulata': guidance.live,
  'Trichopodus leerii': guidance.pearl,
  'Danio rerio': guidance.zebra,
  'Lysmata amboinensis': guidance.cleaner,
  'Nemateleotris magnifica': guidance.fire,
  'Synchiropus splendidus': guidance.mandarin,
};

function stock(name: string, species: string, aliases: string, habitat: Animal['habitat'],
  kind: LivestockKind, source: string, care = husbandry[species] ?? additionalCare[name]): Animal {
  if (!care && kind === 'plant') {
    const tips: Record<string,string> = {
      'Anubias': 'For the Petite cultivar, leave the rhizome exposed. Burying it can cause rot.',
      'Java Fern': 'Low light and CO₂ demand. Dark spots beneath leaves may be spore structures.',
      'Straight Vallisneria': 'The Tiger cultivar grows quickly and spreads by runners. Allow space in the background.',
      "Wendt's Water Trumpet": 'The Tropica cultivar tolerates hard water and has low light and CO₂ requirements.',
    };
    if (tips[name]) care = { text: tips[name], scope: 'Plant requirements', url: source };
  }
  return { category: 'livestock', name, species, aliases, habitat, kind, source, ...(care ? { care } : {}) };
}

const eco = 'EcoTech Marine';
function gear(manufacturer: string, model: string, kind: EquipmentKind, detail: string,
  aliases: string, source: string, specification?: string): Hardware {
  return { category: 'equipment', name: manufacturer + ' ' + model, manufacturer, model, kind, detail, aliases, source, ...(specification ? { specification } : {}) };
}

const fluval = 'https://fluvalaquatics.com/us/shop/product/';
const watts = [50, 100, 150, 200, 300];
const plantNames: Partial<Record<string, string>> = {
  'Ceratophyllum demersum': 'hornwort', 'Echinodorus grisebachii': 'amazon sword',
  'Hygrophila difformis': 'water wisteria', 'Microsorum pteropus': 'java fern',
  'Taxiphyllum barbieri': 'java moss', 'Phyllanthus fluitans': 'red root floater',
  'Limnobium laevigatum': 'amazon frogbit', 'Sagittaria subulata': 'dwarf sag',
};

// Keep supplemental guidance separate from the individual supplier listing.
const hazardCorrections: Record<string, string> = {
  'Doryrhamphus excisus': 'https://www.fishbase.org/summary/5969',
  'Hippocampus zosterae': 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=484&genusname=Hippocampus&speciesname=zosterae',
  'Hippocampus erectus': 'https://www.fishbase.se/country/CountrySpeciesSummary.php?c_code=340&genusname=Hippocampus&speciesname=erectus',
};
// WoRMS accepted-name search aliases. Preserve the supplier identity and its photo key.
const acceptedNames: Partial<Record<string, string>> = {
  "Acropora efflorescens": "Acropora cytherea",
  "Acropora formosa": "Acropora muricata",
  "Acropora nobilis": "Acropora robusta",
  "Acropora plana": "Acropora tenuis",
  "Valencienna bella": "Valenciennea bella",
  "Astraea phoebia": "Lithopoma phoebium",
  "Caulastrea curvata": "Astraeosmilia curvata",
  "Caulastrea echinulata": "Caulastraea echinulata",
  "Caulastrea furcata": "Caulastraea furcata",
  "Chromis acares": "Pycnochromis acares",
  "Chromis agilis": "Pycnochromis agilis",
  "Chromis cyaneus": "Azurina cyanea",
  "Chromis margaritifer": "Pycnochromis margaritifer",
  "Chromis retrofasciata": "Pycnochromis retrofasciatus",
  "Cinachyra alloclada": "Cinachyrella alloclada",
  "Cypraea moneta": "Monetaria moneta",
  "Epicystis crucifer": "Phymanthus crucifer",
  "Equetus acuminatus": "Pareques acuminatus",
  "Euphyllia ancora": "Fimbriaphyllia ancora",
  "Euphyllia divisa": "Fimbriaphyllia divisa",
  "Euphyllia yaeyamaensis": "Fimbriaphyllia yaeyamaensis",
  "Favia speciosa": "Dipsastraea speciosa",
  "Fungia repanda": "Lithophyllon repanda",
  "Heteractis crispa": "Radianthus crispa",
  "Heteractis magnifica": "Radianthus magnifica",
  "Heteractis malu": "Radianthus malu",
  "Hymenocera elegans": "Hymenocera picta",
  "Larabicus quadrilineatus": "Labroides quadrilineatus",
  "Lima scabra": "Ctenoides scaber",
  "Macrodactyla doreensis": "Radianthus doreensis",
  "Neopetrolisthes ohshimai": "Neopetrolisthes maculatus",
  "Paracentropyge multifasciata": "Centropyge multifasciata",
  "Paraglyphidodon oxyodon": "Neoglyphidodon oxyodon",
  "Parapegasus natans": "Pegasus volitans",
  "Periclimenes brevicarpalis": "Ancylocaris brevicarpalis",
  "Plectranthias inermis": "Xenanthias inermis",
  "Premnas biaculeatus": "Amphiprion biaculeatus",
  "Promantellum vigens": "Limaria orientalis",
  "Pseudanthias aurulentus": "Pyronotanthias aurulentus",
  "Pseudanthias bartlettorum": "Nemanthias bartlettorum",
  "Pseudanthias bicolor": "Nemanthias bicolor",
  "Pterois antennata": "Pteropterus antennatus",
  "Pterois mombasae": "Pteropterus mombasae",
  "Pusiostoma mendicaria": "Engina mendicaria",
  "Rhodactis mussoides": "Platyzoanthus mussoides",
  "Sinularia flexibilis": "Sclerophytum flexibile",
  "Trachyphyllia radiata": "Trachyphyllia geoffroyi",
  "Turbinaria peltata": "Duncanopsammia peltata",
};
const manufacturerSources: Record<string, string> = {
  "Orbit 2 Cross-Flow Pump": "https://www.aquaillumination.com/products/orbit",
  "Axis 90 Centrifugal Pump": "https://www.aquaillumination.com/products/axis",
  "Axis 40 Centrifugal Pump": "https://www.aquaillumination.com/products/axis",
  "Axis 20 Centrifugal Pump": "https://www.aquaillumination.com/products/axis",
  "Reefer DC 600 Protein Skimmer w/ Controller": "https://redseafish.com/smart-hardware/dc-skimmer-tech-specs/",
  "Reefer DC 900 Protein Skimmer w/ Controller": "https://redseafish.com/smart-hardware/dc-skimmer-tech-specs/",
  "Calcium Colorimeter HI758 Hanna Checker - Marine Water": "https://hannainst.com/hi758-calcium.html",
  "Nitrate High Range Colorimeter HI782 - Marine Water": "https://hannainst.com/marine-nitrate-high-range-checker-hc-hi782-r.html",
  "Phosphate Ultra Low Range PPM Colorimeter HI774 Hanna Checker - Marine Water": "https://hannainst.com/phosphate-ultra-low-range-colorimeter-checkerr-hc-hi774.html",
  "Marine pH Colorimeter HI780 Hanna Checker": "https://hannainst.com/marine-pH-checker-hi780.html",
  "Marine Ammonia Colorimeter HI784": "https://hannainst.com/marine-ammonia-checker-hc.html",
  'Orbit 4 Cross-Flow Pump': 'https://www.aquaillumination.com/products/orbit',
  'Alkalinity DKH Colorimeter HI772 Hanna Checker - Marine Water': 'https://hannainst.com/marine-alkalinity-dkh-checkerr-hc-hi772.html',
  'Reefer DC 300 Protein Skimmer w/ Controller': 'https://redseafish.com/smart-hardware/dc-skimmer-tech-specs/',
};
function marineCare(species: string, kind: LivestockKind, text: string, url: string): Care {
  if (hazardCorrections[species]) return {
    scope: 'Supplier guidance and safety', text: text.replace(/^Venomous\n/, '') +
      '\nSafety · FishBase does not identify this species as a threat to humans. Supplier venom flag not corroborated.',
    url: hazardCorrections[species],
  };
  if (/^(Arothron|Canthigaster|Diodon|Chilomycterus|Tetraodon|Dichotomyctere) /.test(species)) return {
    scope: 'Supplier guidance and safety', text: 'Potential toxin hazard · Pufferfish can contain potent toxins; never consume aquarium livestock.\n' + text.replace(/^Venomous\n/, ''),
    url: 'https://www.fda.gov/food/outbreaks-foodborne-illness/how-report-seafood-related-toxin-and-scombrotoxin-fish-poisoning-illnesses',
  };
  if (/^(Zoanthus|Palythoa|Protopalythoa) /.test(species)) return {
    scope: 'Trade variety and safety', text: 'Potential palytoxin hazard · Some zoanthids contain dangerous toxins. Avoid aerosol-producing handling.\n' + text,
    url: 'https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6431a4.htm',
  };
  const group = species.startsWith('Amphiprion ') ? guidance.clown
    : species.startsWith('Centropyge ') ? guidance.angel
    : /^(Gobiodon|Amblyeleotris|Cryptocentrus|Stonogobiops) /.test(species) ? guidance.goby : undefined;
  if (group) return { scope: 'Supplier and group guidance', text: text + '\n\nGroup guidance · ' + group.text, url: group.url };
  if (species === 'Siganus spinus') return {
    scope: 'Supplier guidance and safety', text: 'Venomous spines\n' + text, url: 'https://fishesofaustralia.net.au/home/species/1886',
  };
  if (species.startsWith('Meiacanthus ')) return {
    scope: 'Supplier guidance and safety', text: 'Venomous bite\n' + text.replace(/^Venomous\n/, ''),
    url: 'https://pubmed.ncbi.nlm.nih.gov/28366739/',
  };
  return { scope: kind === 'coral' ? 'Trade variety' : 'Supplier guidance', text, url };
}

export const catalog: readonly Profile[] = [
  stock("Clarkii Clownfish", "Amphiprion clarkii", "Clark's anemonefish yellowtail clownfish", "Marine", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=585&genusname=Amphiprion&speciesname=clarkii"),
  stock("Ocellaris Clownfish", "Amphiprion ocellaris", "false percula common clownfish", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=360&genusname=Amphiprion&speciesname=ocellaris"),
  stock("Percula Clownfish", "Amphiprion percula", "true percula", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Amphiprion&speciesname=percula"),
  stock("Purple Tang", "Zebrasoma xanthurum", "yellowtail surgeonfish", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=368&genusname=Zebrasoma&speciesname=xanthurum"),
  stock("Yellow Tang", "Zebrasoma flavescens", "yellow surgeonfish", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=764&genusname=Zebrasoma&speciesname=flavescens"),
  stock("Yellow Mimic Tang", "Acanthurus pyroferus", "chocolate surgeonfish chocolate tang", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=242&genusname=Acanthurus&speciesname=pyroferus"),
  stock("Blue Tang", "Paracanthurus hepatus", "regal hippo tang palette surgeonfish", "Marine", "fish", "https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Paracanthurus&SpeciesName=hepatus&print=&sps="),
  stock("Royal Gramma", "Gramma loreto", "fairy basslet", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=484&genusname=Gramma&speciesname=loreto"),
  stock("Firefish", "Nemateleotris magnifica", "fire goby dartfish", "Marine", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=690&genusname=Nemateleotris&speciesname=magnifica"),
  stock("Mandarin Dragonet", "Synchiropus splendidus", "mandarinfish green mandarin", "Marine", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Synchiropus&speciesname=splendidus"),
  stock("Banggai Cardinalfish", "Pterapogon kauderni", "kaudern cardinal", "Marine", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Pterapogon&SpeciesName=kauderni&pda=1&sps="),
  stock("Blue Green Chromis", "Chromis viridis", "green chromis", "Marine", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=316&genusname=Chromis&speciesname=viridis"),
  stock("Betta", "Betta splendens", "siamese fighting fish", "Freshwater", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=214&genusname=Betta&speciesname=splendens"),
  stock("Neon Tetra", "Paracheirodon innesi", "neon", "Freshwater", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=242&genusname=Paracheirodon&speciesname=innesi"),
  stock("Cardinal Tetra", "Paracheirodon axelrodi", "red neon", "Freshwater", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Paracheirodon&SpeciesName=axelrodi&pda=1&sps="),
  stock("Guppy", "Poecilia reticulata", "millionfish", "Freshwater", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=203&genusname=Poecilia&speciesname=reticulata"),
  stock("Freshwater Angelfish", "Pterophyllum scalare", "angel fish", "Freshwater", "fish", "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Pterophyllum&speciesname=scalare"),
  stock("Goldfish", "Carassius auratus", "fancy goldfish", "Freshwater", "fish", "https://www.fishbase.se/summary/271"),
  stock("Zebra Danio", "Danio rerio", "zebrafish", "Freshwater", "fish", "https://www.fishbase.se/summary/Danio-rerio.html"),
  stock("Pearl Gourami", "Trichopodus leerii", "lace gourami", "Freshwater", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Trichopodus&print=1&speciesname=leerii"),
  stock("Southern Platy", "Xiphophorus maculatus", "platyfish", "Freshwater", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Xiphophorus&SpeciesName=maculatus&pda=1&sps="),
  stock("Discus", "Symphysodon aequifasciatus", "blue discus", "Freshwater", "fish", "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=076&genusname=Symphysodon&speciesname=aequifasciatus"),
  stock("Pacific Cleaner Shrimp", "Lysmata amboinensis", "skunk cleaner shrimp", "Marine", "invertebrate", "https://www.aquariumofpacific.org/onlinelearningcenter/species/pacific_cleaner_shrimp"),
  stock("Bubble Tip Anemone", "Entacmaea quadricolor", "BTA bubbletip", "Marine", "invertebrate", "https://animaldiversity.org/accounts/Amphiprion_frenatus/"),
  stock("Torch Coral", "Euphyllia glabrescens", "LPS", "Marine", "coral", "https://www.coralsoftheworld.org/species_factsheets/species_factsheet_summary/euphyllia-glabrescens/"),
  stock("Acropora millepora", "Acropora millepora", "milli SPS", "Marine", "coral", "https://www.coralsoftheworld.org/species_factsheets/species_factsheet_summary/acropora-millepora/"),
  stock("Cherry Shrimp", "Neocaridina davidi", "red cherry shrimp RCS", "Freshwater", "invertebrate", "https://ask.ifas.ufl.edu/publication/IN1301"),
  stock("Amano Shrimp", "Caridina multidentata", "Yamato shrimp", "Freshwater", "invertebrate", "https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Amano-Shrimp_EN.pdf#page=1"),
  stock("Anubias", "Anubias barteri", "broadleaf anubias", "Freshwater", "plant", "https://tropica.com/products/anubias-barteri-petite-101h"),
  stock("Java Fern", "Microsorum pteropus", "java fern", "Freshwater", "plant", "https://tropica.com/products/microsorum-pteropus-008-xl"),
  stock("Straight Vallisneria", "Vallisneria spiralis", "tape grass", "Freshwater", "plant", "https://tropica.com/products/vallisneria-spiralis-tiger?variant=53816301584722"),
  stock("Wendt's Water Trumpet", "Cryptocoryne wendtii", "crypt", "Freshwater", "plant", "https://tropica.com/collections/all-products/products/cryptocoryne-wendtii-tropica-109e"),
  ...['MP10', 'MP40', 'MP60'].map((m,i) => gear(eco, 'VorTech ' + m + ' QD', 'pump',
    'Circulation pump · QuietDrive', m + 'wQD ' + m + 'mQD wavemaker powerhead', 'https://ecotechmarine.com/vortech',
    m + 'mQD rated flow · ' + [2500,5000,9000][i] + ' US gal/h. Check the model suffix before comparing earlier versions.')),
  ...['3.0', '6.0', '7.0', '9.0'].map((m,i) => gear('Sicce', 'Syncra SDC ' + m, 'pump',
    'Wi-Fi return pump', 'return multipurpose Sicce ' + m, 'https://www.sicce.com/en/products/multifunction-pumps/syncra-sdc.html',
    'Rated maximum flow · ' + [3000,5500,7000,9000][i] + ' L/h')),
  ...['10–30', '20–45', '40–70', '50–100'].map((range, i) => gear('Fluval', (i + 1) + '07', 'filtration',
    'Canister filter · ' + range + ' US gal', 'external canister filter', 'https://fluvalaquatics.com/us/shop/product/07-series')),
  ...['Blue', 'Pro'].flatMap(color => ['XR15', 'XR30'].map(size => gear(eco, 'Radion ' + size + ' G6 ' + color,
    'lighting', size === 'XR15' ? 'LED · 95 W' : 'LED · 215 W', 'LED light', 'https://ecotechmarine.com/radion'))),
  ...['Prime 16HD', 'Hydra 32HD', 'Hydra 64HD'].map(m => gear('AquaIllumination', m,
    'lighting', 'LED light', 'AI LED reef', 'https://support.aquaillumination.com/hc/en-us/articles/40562411067927-AI-Lens-Prime-16HD-32HD-64HD-Installation')),

  ...fish.map(([name, species, url, marine, key]) =>
    stock(name, species, '', marine ? 'Marine' : 'Freshwater', 'fish', url, key ? guidance[key] : undefined)),
  ...plants.map(([name, growth, light, carbon, url]) => {
    const species = name.split(" '")[0];
    return stock(name, species, plantNames[species] ?? '', 'Freshwater', 'plant', url, {
      scope: 'Plant requirements', text: 'Light demand · ' + light + '\nCO₂ demand · ' + carbon + '\nGrowth rate · ' + growth, url,
    });
  }),
  ...watts.map((w,i) => gear('Aqueon', 'Pro Adjustable Heater ' + w + 'W', 'heater',
    w + ' W · up to ' + [20,40,55,75,100][i] + ' US gal', 'submersible thermostat',
    'https://www.aqueon.com/products/heating/pro-adjustable-aquarium-heater')),
  ...watts.map(w => gear('Fluval', 'M' + w, 'heater', w + ' W · adjustable 66–86 °F',
    'submersible M series', fluval + 'm-series-heaters')),
  ...[100,200,300].map((w,i) => gear('Fluval', 'E' + w, 'heater',
    w + ' W · up to ' + [30,65,100][i] + ' US gal', 'electronic E series', fluval + 'e-series-heaters')),
  ...[15,30,40,65].map((v,i) => gear('Fluval', 'U' + (i + 1), 'filtration',
    'Underwater filter · up to ' + v + ' US gal', 'internal filter', fluval + 'u-series-underwater-filters')),
  ...[175,250,400].map((v,i) => gear('Fluval', 'FX' + (i + 1) * 2, 'filtration',
    'Canister filter · up to ' + v + ' US gal', 'external filter', fluval + 'fx-series-canister-filters')),
  ...[20,30,50,70,110].map((v,i) => gear('Fluval', 'AquaClear AC' + v, 'filtration',
    'Power filter · ' + [5,10,20,40,60][i] + '–' + v + ' US gal', 'hang on back HOB', fluval + 'aquaclear')),
  ...[22,32,46,59].map((w,i) => gear('Fluval', 'Plant 3.0 ' + w + 'W', 'lighting',
    'LED · ' + w + ' W · ' + ['15–24','24–34','36–46','48–60'][i] + ' in', 'planted LED', fluval + 'plant-3-0')),
  ...[265,425,740,1375].map((v,i) => gear('Fluval', 'CP' + (i+1), 'pump',
    'Circulation · ' + v + ' US gal/h', 'wavemaker', 'https://fluvalaquatics.com/es/en/product/cp4-circulation-pump/')),
  ...['S2','M2','L2'].map((m,i) => gear(eco, 'Vectra ' + m, 'pump',
    'Return pump · ' + [1400,2000,3100][i] + ' US gal/h', 'DC return', 'https://ecotechmarine.com/vectra')),
  ...fishBase.map(([name, species, lookup, habitat, length, unit]) => {
    const url = 'https://www.fishbase.se/summary/' + lookup.replace(' ', '-') + '.html';
    const measure = { SL: 'standard length', TL: 'total length', FL: 'fork length' }[unit];
    return stock(name, species, lookup === species ? '' : lookup, habitat, 'fish', url, {
      scope: 'FishBase species record', url,
      text: 'Reported maximum · ' + length + ' cm (' + measure + ').' +
        (lookup === species ? '' : '\nAlso indexed as ' + lookup + '.') +
        '\nCheck adult space, diet and compatibility separately. A recorded size alone cannot establish tank suitability.',
    });
  }),
  ...marine.map(([name, species, kind, text, slug]) => {
    const url = 'https://www.liveaquaria.com/products/' + slug;
    const accepted = acceptedNames[species];
    const care = marineCare(species, kind, text, url);
    const review = identityReviews[species];
    const indexed = review?.status === 'synonym' || review?.status === 'spelling';
    const synonym = species === 'Heterocentrotus mammilatus' ? 'Heterocentrotus mamillatus' : undefined;
    if (synonym) {
      care.text += '\nSeaLifeBase accepted name · ' + synonym;
    } else if (species === 'Echinaster echinophorus') {
      care.text += '\nGBIF accepted name · Echinaster echinophorus';
    } else if (review) {
      const label = indexed ? 'Reference name' : review.status === 'conflict' ? 'Conflicting identification' : 'Possible registry match';
      care.text += '\n' + label + ' · ' + review.reference + '\n' + review.basis;
    }
    if (accepted) care.text += '\nWoRMS accepted name · ' + accepted;
    return stock(name, species, indexed ? review.reference : synonym ?? accepted ?? '', 'Marine', kind, url, care);
  }),
  ...registry.map(([species, kind, family, order, id]) => {
    const url = 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=' + id;
    return stock(species, species, family + ' ' + order, 'Marine', kind, url, {
      scope: 'WoRMS identification', url,
      text: 'Family · ' + family + '\nOrder · ' + order + '\nAphiaID · ' + id +
        '\nSpecies-specific care and compatibility remain unverified.',
    });
  }),
  ...cultivars.map(([name, label, url, text]) => stock(name, label, '', 'Freshwater', 'plant', url,
    { scope: 'Supplier plant guidance', url, text })),
  ...eheim.map(([model, kind, ratings, url]) => gear('EHEIM', model, kind,
    'European specifications · Verify local voltage and frequency before use.', kind, url, ratings)),
  ...retail.map(([brand, model, kind, detail, ratings, slug]) => ({
    ...gear(brand, model, kind, detail, 'BRS', 'https://www.bulkreefsupply.com/' + slug, ratings),
    ...(manufacturerSources[model] ? { manufacturerSource: manufacturerSources[model] } : {}),
  })),
  ...[35,55,75,110].map((v,i) => gear('Seachem', 'Tidal ' + v, 'filtration',
    'Hang-on filter · up to ' + v + ' US gal', 'HOB power filter', 'https://www.seachem.com/tidal-compare.php',
    'Rated flow · ' + [130,250,350,450][i] + ' US gal/h')),
  ...[30,50,70].map((v,i) => gear('Fluval', 'C' + (i+2), 'filtration',
    'Clip-on filter · up to ' + v + ' US gal', 'HOB power filter', fluval + 'c-series-clip-on-filters')),
  ...[101,202,402].map((m,i) => gear('Fluval', 'A' + m, 'pump',
    'Air pump · ' + ['90–110','180–220','330–370'][i] + ' L/h', 'aeration', fluval + 'a-series')),
  ...[10,25,50].map((w,i) => gear('Fluval', 'P' + w, 'heater',
    w + ' W · up to ' + [3,6,15][i] + ' US gal', 'submersible heater', fluval + 'p-series-heaters')),
  ...watts.map((w,i) => gear('Fluval', 'T' + w, 'heater',
    w + ' W · up to ' + [15,30,45,65,80][i] + ' US gal', 'electronic heater', fluval + 't-series-heaters')),
  ...[12,18,27,35].map((w,i) => gear('Fluval', 'Aquasky 3.0 ' + w + 'W', 'lighting',
    'LED · ' + w + ' W · ' + ['15–24.5','24.25–36.5','36–48.25','48.25–60.5'][i] + ' in', 'LED', fluval + 'aquasky-3-0')),
  ...[22,32,46,59].map((w,i) => gear('Fluval', 'Marine 3.0 ' + w + 'W', 'lighting',
    'LED · ' + w + ' W · ' + ['15–24','24–36','36–48','48–60'][i] + ' in', 'reef LED', fluval + 'marine-3-0')),
  ...['Reef','Plant'].flatMap(line => [22,32,46,59].map((w,i) => gear('Fluval', line + ' 4.0 ' + w + 'W', 'lighting',
    'LED · ' + w + ' W · ' + ['15–24','23–35','35–49','46.25–61'][i] + ' in', 'LED', fluval + line.toLowerCase() + '-4-0'))),
  ...[60,90,120,150].map((m,i) => gear('Fluval', 'Plant Pro ' + m, 'lighting',
    'LED · ' + [38,60,90,120][i] + ' W · ' + ['15–23.5','23.25–34','35–48.25','46.25–60.5'][i] + ' in', 'planted LED', fluval + 'plant-pro')),
  gear('Fluval', 'Reef 4.0 Nano', 'lighting', 'LED · 25 W', 'marine LED', fluval + 'reef-4-0-nano'),
  gear('Fluval', 'Plant 4.0 Nano', 'lighting', 'LED · 20 W', 'planted LED', fluval + 'plant-4-0-led-nano-20w'),
  gear('Fluval', 'Plant 3.0 Nano', 'lighting', 'LED · 15 W', 'planted LED', fluval + 'plant-3-0-nano'),
  ...['0.5','1.0','1.5','2.0','2.5','3.0','3.5','4.0','5.0'].map((m,i) => gear('Sicce', 'Syncra Silent ' + m, 'pump',
    'Maximum flow · ' + [700,950,1350,2150,2400,2700,2500,3500,5000][i] + ' L/h', 'return pump',
    'https://www.sicce.com/en/products/multifunction-pumps/syncra-silent.html', 'Ratings for 230–240 V, 50 Hz models.')),
  ...lifereef,
  ...noopsyche,
  ...ghl,
];
