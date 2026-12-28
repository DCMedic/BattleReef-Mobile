import type { EquipmentKind, LivestockKind } from '../domain/models';

export const edition = 1;
export const reviewed = '2026-12-27';

type Identity = { name: string; aliases: string; source: string };
export type Animal = Identity & {
  category: 'livestock'; species: string; kind: LivestockKind; habitat: 'Marine' | 'Freshwater';
};
export type Hardware = Identity & {
  category: 'equipment'; manufacturer: string; model: string; kind: EquipmentKind; detail: string;
};
export type Profile = Animal | Hardware;

function stock(name: string, species: string, aliases: string, habitat: Animal['habitat'],
  kind: LivestockKind, source: string): Animal {
  return { category: 'livestock', name, species, aliases, habitat, kind, source };
}

const eco = 'EcoTech Marine';
function gear(manufacturer: string, model: string, kind: EquipmentKind, detail: string,
  aliases: string, source: string): Hardware {
  return { category: 'equipment', name: manufacturer + ' ' + model, manufacturer, model, kind, detail, aliases, source };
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
  stock("Java Fern", "Microsorum pteropus", "windelov", "Freshwater", "plant", "https://tropica.com/products/microsorum-pteropus-windelv-008b"),
  stock("Straight Vallisneria", "Vallisneria spiralis", "tape grass", "Freshwater", "plant", "https://tropica.com/products/vallisneria-spiralis-tiger?variant=53816301584722"),
  stock("Wendt's Water Trumpet", "Cryptocoryne wendtii", "crypt", "Freshwater", "plant", "https://tropica.com/collections/all-products/products/cryptocoryne-wendtii-tropica-109e"),
  ...['MP10', 'MP40', 'MP60'].map(m => gear(eco, 'VorTech ' + m + ' QD', 'pump',
    'Circulation pump · QuietDrive', m + 'wQD wavemaker powerhead', 'https://ecotechmarine.com/vortech')),
  ...['3.0', '6.0', '7.0', '9.0'].map(m => gear('Sicce', 'Syncra SDC ' + m, 'pump',
    'Wi-Fi return pump', 'return multipurpose', 'https://www.sicce.com/en/products/multifunction-pumps/syncra-sdc.html')),
  ...['10–30', '20–45', '40–70', '50–100'].map((range, i) => gear('Fluval', (i + 1) + '07', 'filtration',
    'Canister filter · ' + range + ' US gal', 'external canister filter', 'https://fluvalaquatics.com/us/shop/product/07-series')),
  ...['Blue', 'Pro'].flatMap(color => ['XR15', 'XR30'].map(size => gear(eco, 'Radion ' + size + ' G6 ' + color,
    'lighting', size === 'XR15' ? 'LED · 95 W' : 'LED · 215 W', 'LED light', 'https://ecotechmarine.com/radion'))),
  ...['Prime 16HD', 'Hydra 32HD', 'Hydra 64HD'].map(m => gear('AquaIllumination', m,
    'lighting', 'LED light', 'AI LED reef', 'https://support.aquaillumination.com/hc/en-us/articles/40562411067927-AI-Lens-Prime-16HD-32HD-64HD-Installation')),
];
