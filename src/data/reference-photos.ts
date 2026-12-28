import type { ImageSourcePropType } from 'react-native';

type Credit = {
  image: ImageSourcePropType;
  author: string;
  title: string;
  license: string;
  terms: string;
  ratio: number;
};

// Existing 500px Commons thumbnails. No modifications to the photographs.
export const photos: Partial<Record<string, Credit>> = {
  'Amphiprion clarkii': {
    image: require('../../assets/reference/amphiprion-clarkii.jpg'), ratio: 500/375,
    title: 'Amphiprion_clarkii_Thailand.jpg', author: 'Silke Baron',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Amphiprion percula': {
    image: require('../../assets/reference/amphiprion-percula.jpg'), ratio: 500/346,
    title: 'A._percula.jpg', author: 'CrisisRose',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Zebrasoma flavescens': {
    image: require('../../assets/reference/zebrasoma-flavescens.jpg'), ratio: 500/348,
    title: 'Zebrasoma_flavescens_Luc_Viatour.jpg', author: 'Luc Viatour',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Paracanthurus hepatus': {
    image: require('../../assets/reference/paracanthurus-hepatus.jpg'), ratio: 500/335,
    title: 'Paletten-Doktorfisch_Münster.JPG', author: 'DerHans04',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Paracheirodon innesi': {
    image: require('../../assets/reference/paracheirodon-innesi.jpg'), ratio: 500/331,
    title: 'Neonsalmler_Paracheirodon_innesi.jpg', author: 'Holger Krisp',
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0/',
  },
  'Poecilia reticulata': {
    image: require('../../assets/reference/poecilia-reticulata.jpg'), ratio: 500/257,
    title: 'Guppy_pho_0048.jpg', author: 'Per Harald Olsen',
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0/',
  },
  'Trichopodus leerii': {
    image: require('../../assets/reference/trichopodus-leerii.jpg'), ratio: 500/334,
    title: 'Trichopodus_leerii_Natural_History_Museum_University_of_Pisa.jpg', author: 'Mattia Nocciola',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Nemateleotris magnifica': {
    image: require('../../assets/reference/nemateleotris-magnifica.jpg'), ratio: 500/375,
    title: 'Fire_dartfish_(Nemateleotris_magnifica)_(43372442502).jpg', author: 'Rickard Zerpe',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Synchiropus splendidus': {
    image: require('../../assets/reference/synchiropus-splendidus.jpg'), ratio: 500/370,
    title: 'Synchiropus_splendidus_2_Luc_Viatour.jpg', author: 'Luc Viatour',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Lysmata amboinensis': {
    image: require('../../assets/reference/lysmata-amboinensis.jpg'), ratio: 500/335,
    title: 'Lysmata_amboinensis_in_Tropicarium-Oceanarium_Budapest.JPG', author: 'Хомелка',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Amphiprion perideraion': {
    image: require('../../assets/reference/amphiprion-perideraion.jpg'), ratio: 500/333,
    title: "Pez_payaso_rosado_(Amphiprion_perideraion),_Anilao,_Filipinas,_2023-08-25,_DD_101.jpg", author: 'Diego Delso',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Acanthurus japonicus': {
    image: require('../../assets/reference/acanthurus-japonicus.jpg'), ratio: 500/375,
    title: "Japanese_surgeonfish_(Acanthurus_japonicus)_(29554756588).jpg", author: 'Rickard Zerpe',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Acanthurus triostegus': {
    image: require('../../assets/reference/acanthurus-triostegus.jpg'), ratio: 500/333,
    title: "Convict_Surgeonfish,_Acanthurus_triostegus.jpg", author: 'brian.gratwicke',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Zebrasoma velifer': {
    image: require('../../assets/reference/zebrasoma-velifer.jpg'), ratio: 500/333,
    title: "Pacific_sailfin_tang_(Zebrasoma_velifer)_Moorea.jpg", author: 'Charles J. Sharp',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Lysmata debelius': {
    image: require('../../assets/reference/lysmata-debelius.jpg'), ratio: 500/375,
    title: "Fire_shrimp.JPG", author: 'Eacesar',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Stenopus hispidus': {
    image: require('../../assets/reference/stenopus-hispidus.jpg'), ratio: 500/375,
    title: "Boxer_shrimp_at_Batu_Moncho.JPG", author: 'Alexander Vasenin',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Tridacna crocea': {
    image: require('../../assets/reference/tridacna-crocea.jpg'), ratio: 500/345,
    title: "Tridacna_crocea_recorte.jpg", author: 'Nick Hobgood',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Clibanarius tricolor': {
    image: require('../../assets/reference/clibanarius-tricolor.jpg'), ratio: 500/367,
    title: "Hermit_crab_cropped.jpg", author: 'RevolverOcelot',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Centropyge bicolor': {
    image: require('../../assets/reference/centropyge-bicolor.jpg'), ratio: 500/398,
    title: "Centropyge_bicolor.jpg", author: 'Julie Bedford, NOAA Photo Library',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Euphyllia glabrescens': {
    image: require('../../assets/reference/euphyllia-glabrescens.jpg'), ratio: 500/375,
    title: "Euphyllia_glabrescens.jpg", author: 'Ryan Boren',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Tridacna maxima': {
    image: require('../../assets/reference/tridacna-maxima.jpg'), ratio: 500/375,
    title: "Tridacna_maxima.jpg", author: 'Kyle Van Houtan',
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0/',
  },
  'Mespilia globulus': {
    image: require('../../assets/reference/mespilia-globulus.jpg'), ratio: 500/536,
    title: "Mespilia_globulus_2zz.jpg", author: 'David J. Stang',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Linckia laevigata': {
    image: require('../../assets/reference/linckia-laevigata.jpg'), ratio: 500/375,
    title: "Linckia_laevigata_2.jpg", author: 'Akram AB',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Plerogyra sinuosa': {
    image: require('../../assets/reference/plerogyra-sinuosa.jpg'), ratio: 500/375,
    title: "Plerogyra_sinuosa.jpg", author: 'Esquilo',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Acanthurus achilles': {
    image: require('../../assets/reference/acanthurus-achilles.jpg'), ratio: 500/587,
    title: "Acanthurus_achilles.jpg", author: 'Jean',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Amblyeleotris yanoi': {
    image: require('../../assets/reference/amblyeleotris-yanoi.jpg'), ratio: 500/335,
    title: "Amblyeleotris_yanoi_32459388.jpg", author: 'Georgina Jones',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Halichoeres richmondi': {
    image: require('../../assets/reference/halichoeres-richmondi.jpg'), ratio: 500/375,
    title: "Richmond's_wrasse_(Halichoeres_richmondi).jpg", author: 'Rickard Zerpe',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Nardoa galatheae': {
    image: require('../../assets/reference/nardoa-galatheae.jpg'), ratio: 500/376,
    title: "Nardoa_galatheae.JPG", author: 'Sébastien Stradal',
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Paguristes cadenati': {
    image: require('../../assets/reference/paguristes-cadenati.jpg'), ratio: 500/281,
    title: "Paguristes_cadenati.jpg", author: 'Andreas März from Darmstadt, Germany',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Odontodactylus scyllarus': {
    image: require('../../assets/reference/odontodactylus-scyllarus.jpg'), ratio: 500/375,
    title: "Odontodactylus_scyllarus.jpg", author: 'Thierry Peres',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Acropora secale': {
    image: require('../../assets/reference/acropora-secale.jpg'), ratio: 500/375,
    title: "Acropora_secale,_Mer.JPG", author: 'Paul Muir',
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cynarina lacrymalis': {
    image: require('../../assets/reference/cynarina-lacrymalis.jpg'), ratio: 500/375,
    title: "Cynarina_lacrymalis.jpeg", author: 'Zoe Richards (Australian Museum)',
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0/',
  },
  'Ricordea yuma': {
    image: require('../../assets/reference/ricordea-yuma.jpg'), ratio: 500/500,
    title: "Ricordea_yuma.jpg", author: 'Will Thomas',
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Heliofungia actiniformis': {
    image: require('../../assets/reference/heliofungia-actiniformis.jpg'), ratio: 500/367,
    title: "Heliofungia_actiniformis_r.jpg", author: 'Josuevg',
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Pavona maldivensis': {
    image: require('../../assets/reference/pavona-maldivensis.jpg'), ratio: 500/375,
    title: "Pavona_maldivensis.jpg", author: 'Zarinah Waheed, Francesca Benzoni, Sancia E. T. van der Meij',
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
}
