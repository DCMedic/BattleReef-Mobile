import type { ImageSourcePropType } from 'react-native';

type Credit = {
  image: ImageSourcePropType;
  author: string;
  title: string;
  license: string;
  terms: string;
  ratio: number;
};

// Existing Commons thumbnails. No modifications to the photographs.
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
  'Acanthastrea echinata': {
    image: require('../../assets/reference/acanthastrea-echinata.jpg'), ratio: 500/368,
    title: "Acanthastrea_echinata.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthemblemaria hancocki': {
    image: require('../../assets/reference/acanthemblemaria-hancocki.jpg'), ratio: 500/375,
    title: "Acanthemblemaria_hancocki2.jpg", author: "Uma dives",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthurus coeruleus': {
    image: require('../../assets/reference/acanthurus-coeruleus.jpg'), ratio: 500/333,
    title: "Pez_cirujano_azul_(Acanthurus_coeruleus),_San_Pedro,_Belice,_2025-12-17,_DD_123.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus fowleri': {
    image: require('../../assets/reference/acanthurus-fowleri.jpg'), ratio: 500/375,
    title: "Blackspine_surgeonfish_(Acanthurus_fowleri)_(32837211697).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acanthurus leucosternon': {
    image: require('../../assets/reference/acanthurus-leucosternon.jpg'), ratio: 500/333,
    title: "Pez_cirujano_azul_cielo_(Acanthurus_leucosternon),_Zanzíbar,_Tanzania,_2024-05-30,_DD_80.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus lineatus': {
    image: require('../../assets/reference/acanthurus-lineatus.jpg'), ratio: 500/334,
    title: "Acanthurus_lineatus_Reunion.jpg", author: "Zsispeo",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Acanthurus maculiceps': {
    image: require('../../assets/reference/acanthurus-maculiceps.jpg'), ratio: 500/358,
    title: "Spotted-face_Surgeonfish,_Christmas_Island_imported_from_iNaturalist_photo_248041648.jpg", author: "(c) Erik Schlögl, some rights reserved (CC BY-SA)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus nigricauda': {
    image: require('../../assets/reference/acanthurus-nigricauda.jpg'), ratio: 500/377,
    title: "Acanthurus_nigricauda,_livrée_claire.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus nigrofuscus': {
    image: require('../../assets/reference/acanthurus-nigrofuscus.jpg'), ratio: 500/375,
    title: "Brown_surgeonfish_(Acanthurus_nigrofuscus)_(42521110265).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acanthurus olivaceus': {
    image: require('../../assets/reference/acanthurus-olivaceus.jpg'), ratio: 500/333,
    title: "A._olivaceus.jpg", author: "Brian Gratwicke",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acanthurus pyroferus': {
    image: require('../../assets/reference/acanthurus-pyroferus.jpg'), ratio: 500/375,
    title: "Mimic_surgeonfish_(Acanthurus_Pyroferus)_(46991497534).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acanthurus tristis': {
    image: require('../../assets/reference/acanthurus-tristis.jpg'), ratio: 500/472,
    title: "Acanthurus_tristis_340437241.jpg", author: "portioid",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acreichthys tomentosus': {
    image: require('../../assets/reference/acreichthys-tomentosus.jpg'), ratio: 500/400,
    title: "Acreichthys_tomentosus_2.JPG", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora echinata': {
    image: require('../../assets/reference/acropora-echinata.jpg'), ratio: 500/375,
    title: "Acropora_echinata_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora granulosa': {
    image: require('../../assets/reference/acropora-granulosa.jpg'), ratio: 500/375,
    title: "Acropora_granulosa,_Mer.jpg", author: "Kate Osborne",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora millepora': {
    image: require('../../assets/reference/acropora-millepora.jpg'), ratio: 500/375,
    title: "Acropora_millepora_Maldives.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora tenuis': {
    image: require('../../assets/reference/acropora-tenuis.jpg'), ratio: 500/375,
    title: "Acropora_tenuis_Maldives.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora valida': {
    image: require('../../assets/reference/acropora-valida.jpg'), ratio: 500/382,
    title: "Acropora_valida.jpeg", author: "David Witherall and Lyka",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Allogalathea elegans': {
    image: require('../../assets/reference/allogalathea-elegans.jpg'), ratio: 330/248,
    title: "Allogalathea_elegans.jpg", author: "TANAKA Juuyoh",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Alpheus randalli': {
    image: require('../../assets/reference/alpheus-randalli.jpg'), ratio: 500/323,
    title: "Pistol_Shrimp01.jpg", author: "Hkchan123, Chinese Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Amblygobius decussatus': {
    image: require('../../assets/reference/amblygobius-decussatus.jpg'), ratio: 500/375,
    title: "Orange-striped_goby_(Amblygobius_decussatus)_(46386884174).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Amphiprion barberi': {
    image: require('../../assets/reference/amphiprion-barberi.jpg'), ratio: 500/375,
    title: "Anemonefishfiji.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Anampses femininus': {
    image: require('../../assets/reference/anampses-femininus.jpg'), ratio: 500/375,
    title: "Aquarium_de_La_Porte_Dorée_-_Tamarin_orange_à_rayures_bleues_(Anampses_femininus).jpg", author: "Melvin TOULLEC",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Anampses neoguinaicus': {
    image: require('../../assets/reference/anampses-neoguinaicus.jpg'), ratio: 330/219,
    title: "Anampses_neoguinaicus.jpg", author: "Leonard Low",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Anisotremus virginicus': {
    image: require('../../assets/reference/anisotremus-virginicus.jpg'), ratio: 500/333,
    title: "Hemúlido_(Anisotremus_virginicus),_San_Pedro,_Belice,_2025-12-17,_DD_93.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Apolemichthys griffisi': {
    image: require('../../assets/reference/apolemichthys-griffisi.jpg'), ratio: 500/889,
    title: "Corl0166_(28304650305).jpg", author: "NOAA Photo Library",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Apolemichthys trimaculatus': {
    image: require('../../assets/reference/apolemichthys-trimaculatus.jpg'), ratio: 500/333,
    title: "Pez_ángel_(Apolemichthys_trimaculatus),_Zanzíbar,_Tanzania,_2024-05-30,_DD_74.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Archaster typicus': {
    image: require('../../assets/reference/archaster-typicus.jpg'), ratio: 330/243,
    title: "Common_sea_star_(Archaster_typicus).jpg", author: "Ria Tan from singapore",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Arothron immaculatus': {
    image: require('../../assets/reference/arothron-immaculatus.jpg'), ratio: 500/375,
    title: "Immaculate_Puffer_(6851422830).jpg", author: "Elias Levy",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Arothron meleagris': {
    image: require('../../assets/reference/arothron-meleagris.jpg'), ratio: 500/333,
    title: "Botete_negro_(Arothron_meleagris),_Cabo_Pulmo,_Baja_California,_México,_2024-12-19,_DD_54.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Assessor flavissimus': {
    image: require('../../assets/reference/assessor-flavissimus.jpg'), ratio: 500/321,
    title: "Assessor_flavissimus.jpg", author: "jpdandretta",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Assessor macneilli': {
    image: require('../../assets/reference/assessor-macneilli.jpg'), ratio: 500/332,
    title: "AssessMacneilRStuartSmith.jpg", author: "Rick Stuart-Smith / Reef Life Survey",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Astropyga radiata': {
    image: require('../../assets/reference/astropyga-radiata.jpg'), ratio: 500/500,
    title: "Falso_erizo_de_fuego_(Astropyga_radiata),_Zanzíbar,_Tanzania,_2024-06-01,_DD_99.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Bacopa caroliniana': {
    image: require('../../assets/reference/bacopa-caroliniana.jpg'), ratio: 500/667,
    title: "Bacopa_caroliniana_BotGardBln07122011D.JPG", author: "User:BotBln",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Bacopa monnieri': {
    image: require('../../assets/reference/bacopa-monnieri.jpg'), ratio: 500/375,
    title: "Starr_010818-0007_Bacopa_monnieri.jpg", author: "Forest & Kim Starr",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Blastomussa wellsi': {
    image: require('../../assets/reference/blastomussa-wellsi.jpg'), ratio: 480/375,
    title: "Blastomussa_merleti.jpg", author: "Benzoni, F.",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Blenniella chrysospilos': {
    image: require('../../assets/reference/blenniella-chrysospilos.jpg'), ratio: 500/346,
    title: "Blenniella_chrysospilos_(Bleeker,_1857).jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Bodianus axillaris': {
    image: require('../../assets/reference/bodianus-axillaris.jpg'), ratio: 500/333,
    title: "Pez_puerco_de_axilas_moteadas_(Bodianus_axillaris),_Nosy_Antanimora,_Madagascar,_2025-09-15,_DD_90.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Bodianus mesothorax': {
    image: require('../../assets/reference/bodianus-mesothorax.jpg'), ratio: 500/333,
    title: "Doncella_crepuscular_(Bodianus_mesothorax),_Anilao,_Filipinas,_2023-08-21,_DD_68.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Bodianus speciosus': {
    image: require('../../assets/reference/bodianus-speciosus.jpg'), ratio: 500/375,
    title: "Bodianus_speciosus.jpg", author: "Thibaud Aronson",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cabomba aquatica': {
    image: require('../../assets/reference/cabomba-aquatica.jpg'), ratio: 500/280,
    title: "Cabomba_aquatica_Aubl._(6780045440).jpg", author: "Alex Popovkin, Bahia, Brazil",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Calcinus elegans': {
    image: require('../../assets/reference/calcinus-elegans.jpg'), ratio: 500/500,
    title: "Calcinus_elegans_01.jpg", author: "Fafner",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cantherhines pardalis': {
    image: require('../../assets/reference/cantherhines-pardalis.jpg'), ratio: 500/375,
    title: "Wirenet_Filefish,_Wilhelma_Zoo_and_Botanical_Garden_Stuttgart,_Stuttgart,_Baden-Württemberg,_DE_imported_from_iNaturalist_photo_359132486.jpg", author: "(c) Nick T., some rights reserved (CC BY-SA)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Canthigaster bennetti': {
    image: require('../../assets/reference/canthigaster-bennetti.jpg'), ratio: 500/333,
    title: "Tamborín_de_Bennett_(Canthigaster_bennetti),_Zanzíbar,_Tanzania,_2024-05-30,_DD_79.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Canthigaster margaritata': {
    image: require('../../assets/reference/canthigaster-margaritata.jpg'), ratio: 500/333,
    title: "Tamborín_del_mar_Rojo_(Canthigaster_margaritata),_Yeda,_Arabia_Saudita,_2025-05-21,_DD_69.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Canthigaster punctatissima': {
    image: require('../../assets/reference/canthigaster-punctatissima.jpg'), ratio: 500/333,
    title: "Botete_bonito_(Canthigaster_punctatissima),_Los_Cabos,_Baja_California,_México,_2024-12-17,_DD_17.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Canthigaster solandri': {
    image: require('../../assets/reference/canthigaster-solandri.jpg'), ratio: 500/400,
    title: "Canthigaster_solandri_(sharpnosed_puffer,_solander's_toby,_or_blue-spotted_toby).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cardamine lyrata': {
    image: require('../../assets/reference/cardamine-lyrata.jpg'), ratio: 500/375,
    title: "Cardamine_lyrata.jpg", author: "batra3x",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Caridina multidentata': {
    image: require('../../assets/reference/caridina-multidentata.jpg'), ratio: 500/333,
    title: "Amano_Garnele_(85281493).jpeg", author: "Stefanie Leuker",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Centropyge joculator': {
    image: require('../../assets/reference/centropyge-joculator.jpg'), ratio: 500/333,
    title: "Centropyge_joculator.jpg", author: "Jokuyken15",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Centropyge multicolor': {
    image: require('../../assets/reference/centropyge-multicolor.jpg'), ratio: 500/333,
    title: "Centropyge_multicolor.jpg", author: "Jokuyken15",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Centropyge multispinis': {
    image: require('../../assets/reference/centropyge-multispinis.jpg'), ratio: 500/365,
    title: "Centropyge_multispinis_Réunion.JPG", author: "Elisabeth Morcel, via Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Centropyge nox': {
    image: require('../../assets/reference/centropyge-nox.jpg'), ratio: 500/500,
    title: "Centropyge_nox_-_Pierre_Pericard_-_552030137.jpeg", author: "Pierre Pericard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Centropyge potteri': {
    image: require('../../assets/reference/centropyge-potteri.jpg'), ratio: 500/360,
    title: "Centropyge_potteri_Angelfish.jpg", author: "T. Sherlock",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cephalopholis formosa': {
    image: require('../../assets/reference/cephalopholis-formosa.jpg'), ratio: 500/403,
    title: "Cephalopholis_formosa_333914688.jpg", author: "portioid",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cephalopholis polleni': {
    image: require('../../assets/reference/cephalopholis-polleni.jpg'), ratio: 500/333,
    title: "Mérou_arlequin_(Cephalopholis_polleni)_(Ifremer_00537-64861).jpg", author: "Marc Taquet",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cephalopholis urodeta': {
    image: require('../../assets/reference/cephalopholis-urodeta.jpg'), ratio: 500/333,
    title: "Cephalopholis_urodeta_427266313.jpg", author: "Ioannis Magouras",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Ceratophyllum demersum': {
    image: require('../../assets/reference/ceratophyllum-demersum.jpg'), ratio: 500/667,
    title: "Ceratophyllum_demersum_-_chiuluan_-_193786724.jpeg", author: "chiuluan",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cetoscarus bicolor': {
    image: require('../../assets/reference/cetoscarus-bicolor.jpg'), ratio: 500/275,
    title: "Cetoscarus_bicolor_by_Jacek_Madejski.jpg", author: "Jacek Madejski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Chaetodon falcula': {
    image: require('../../assets/reference/chaetodon-falcula.jpg'), ratio: 500/375,
    title: "Bep_chaetodon_falcula.jpg", author: "Bernard E. Picton BernardP",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon larvatus': {
    image: require('../../assets/reference/chaetodon-larvatus.jpg'), ratio: 500/333,
    title: "Pez_mariposa_encapuchado_(Chaetodon_larvatus),_Yeda,_Arabia_Saudita,_2025-05-19,_DD_67.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon melapterus': {
    image: require('../../assets/reference/chaetodon-melapterus.jpg'), ratio: 500/341,
    title: "Pez_mariposa_arábigo_(Chaetodon_melapterus),_islas_Ad_Dimaniyat,_Omán,_2024-08-13,_DD_93.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon ulietensis': {
    image: require('../../assets/reference/chaetodon-ulietensis.jpg'), ratio: 500/333,
    title: "Pacific_double-saddle_butterfly_fish_(Chaetodon_ulietensis)_Moorea.jpg", author: "Charles J. Sharp",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodontoplus caeruleopunctatus': {
    image: require('../../assets/reference/chaetodontoplus-caeruleopunctatus.jpg'), ratio: 500/316,
    title: "Chaetodontoplus_caeruleopunctatus.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chelidonura varians': {
    image: require('../../assets/reference/chelidonura-varians.jpg'), ratio: 500/700,
    title: "Chelidonura_varians.JPG", author: "I, Jens Petersen",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Chromis limbaughi': {
    image: require('../../assets/reference/chromis-limbaughi.jpg'), ratio: 500/340,
    title: "Chromis_limbaughi_-_Jean-Paul_Boerekamps_-_763042913.jpeg", author: "Jean-Paul Boerekamps",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Chromis nitida': {
    image: require('../../assets/reference/chromis-nitida.jpg'), ratio: 500/375,
    title: "Chromis_nitida.jpg", author: "Richard Ling from NSW, Australia",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Chromis viridis': {
    image: require('../../assets/reference/chromis-viridis.jpg'), ratio: 500/383,
    title: "Blue-green_Chromis,_Kiribati_imported_from_iNaturalist_photo_345755248.jpg", author: "(c) Debra Baker, some rights reserved (CC BY)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chrysiptera cyanea': {
    image: require('../../assets/reference/chrysiptera-cyanea.jpg'), ratio: 500/319,
    title: "Chrysiptera_cyanea_Gratwicke.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chrysiptera rollandi': {
    image: require('../../assets/reference/chrysiptera-rollandi.jpg'), ratio: 500/333,
    title: "Damisela_de_Rolland_(Chrysiptera_rollandi),_Anilao,_Filipinas,_2023-08-24,_DD_57.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cirrhilabrus cyanogularis': {
    image: require('../../assets/reference/cirrhilabrus-cyanogularis.jpg'), ratio: 500/404,
    title: "BTFairyWrasse_05.jpg", author: "Basilosauridae",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cirrhilabrus jordani': {
    image: require('../../assets/reference/cirrhilabrus-jordani.jpg'), ratio: 500/433,
    title: "Cirrhilabrus_jordani.jpg", author: "Hiroyuki Tanaka, MD",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cirrhilabrus punctatus': {
    image: require('../../assets/reference/cirrhilabrus-punctatus.jpg'), ratio: 500/380,
    title: "Cirrhilabrus_punctatus_-_Debra_Baker_-_726767203.jpeg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cirripectes stigmaticus': {
    image: require('../../assets/reference/cirripectes-stigmaticus.jpg'), ratio: 500/365,
    title: "Cirripectes_stigmaticus_Réunion.jpg", author: "Elisabeth Morcel",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Coradion altivelis': {
    image: require('../../assets/reference/coradion-altivelis.jpg'), ratio: 500/419,
    title: "Coradion_altivelis_340757152.jpg", author: "portioid",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Coris atlantica': {
    image: require('../../assets/reference/coris-atlantica.jpg'), ratio: 500/284,
    title: "Coris_atlantica.jpg", author: "Jean-Paul Boerekamps",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Coris gaimard': {
    image: require('../../assets/reference/coris-gaimard.jpg'), ratio: 500/333,
    title: "Lábrido_(Coris_gaimard),_Anilao,_Filipinas,_2023-08-23,_DD_68.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Coryphopterus personatus': {
    image: require('../../assets/reference/coryphopterus-personatus.jpg'), ratio: 500/375,
    title: "Coryphopterus_personatus_257782505.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Crinum calamistratum': {
    image: require('../../assets/reference/crinum-calamistratum.jpg'), ratio: 500/700,
    title: "Crinum_calamistratum_kz03.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cryptocoryne albida': {
    image: require('../../assets/reference/cryptocoryne-albida.jpg'), ratio: 500/375,
    title: "Cryptocoryne_albida_kz02.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cryptocoryne spiralis': {
    image: require('../../assets/reference/cryptocoryne-spiralis.jpg'), ratio: 500/375,
    title: "Fig._06_Cryptocoryne_spiralis.jpg", author: "Ruppia2000",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ctenochaetus tominiensis': {
    image: require('../../assets/reference/ctenochaetus-tominiensis.jpg'), ratio: 500/375,
    title: "Orangetip_bristletooth_(Ctenochaetus_tominiensis)_(37331503935).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Culcita novaeguineae': {
    image: require('../../assets/reference/culcita-novaeguineae.jpg'), ratio: 500/333,
    title: "CulcitanovguineaeJI1.jpg", author: "Joi Ito",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Cypraea tigris': {
    image: require('../../assets/reference/cypraea-tigris.jpg'), ratio: 500/375,
    title: "Cypraea_tigris_(Tiger_cowrie).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dactylopus kuiteri': {
    image: require('../../assets/reference/dactylopus-kuiteri.jpg'), ratio: 500/333,
    title: "Dactylopus_kuiteri_(Orange_and_Black_Dragonet)_-_Dumaguete,_Philippines-Edit.jpg", author: "Karenhoneycutt",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Danio margaritatus': {
    image: require('../../assets/reference/danio-margaritatus.jpg'), ratio: 500/375,
    title: "Danio_Margaritatus_malle_(zoom).jpg", author: "Cisamarc",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dascyllus carneus': {
    image: require('../../assets/reference/dascyllus-carneus.jpg'), ratio: 500/500,
    title: "Dascyllus_carneus_Mayotte.jpg", author: "© Frédéric Ducarme / Wikimedia Commons",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Dascyllus marginatus': {
    image: require('../../assets/reference/dascyllus-marginatus.jpg'), ratio: 500/333,
    title: "Pomacéntrido_(Dascyllus_marginatus),_mar_Rojo,_Egipto,_2023-04-19,_DD_46.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Dascyllus melanurus': {
    image: require('../../assets/reference/dascyllus-melanurus.jpg'), ratio: 500/375,
    title: "Blacktailed_dascyllus_(Dascyllus_melanurus)_(48651647008).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Diadema setosum': {
    image: require('../../assets/reference/diadema-setosum.jpg'), ratio: 500/375,
    title: "Diadema_setosum_Oman.JPG", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Diploastrea heliopora': {
    image: require('../../assets/reference/diploastrea-heliopora.jpg'), ratio: 330/247,
    title: "Helcogramma_striata_(Neon_triplefin)_on_Diploastrea_heliopora_(Hard_coral).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Discordipinna griessingeri': {
    image: require('../../assets/reference/discordipinna-griessingeri.jpg'), ratio: 500/277,
    title: "Spikefin_Goby.jpg", author: "John E. Randall, Ph.D",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Doryrhamphus excisus': {
    image: require('../../assets/reference/doryrhamphus-excisus.jpg'), ratio: 500/181,
    title: "Doryrhamphus_excisus.jpg", author: "Andreas März from Flickr: [1]",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Doryrhamphus janssi': {
    image: require('../../assets/reference/doryrhamphus-janssi.jpg'), ratio: 500/400,
    title: "Doryrhamphus_janssi_-_Pierre_Pericard_-_538923257.jpeg", author: "Pierre Pericard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Echinophyllia aspera': {
    image: require('../../assets/reference/echinophyllia-aspera.jpg'), ratio: 330/244,
    title: "Echinophyllia_aspera.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ecsenius bicolor': {
    image: require('../../assets/reference/ecsenius-bicolor.jpg'), ratio: 500/304,
    title: "Bicolor_blenny_Ecsenius_bicolor.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ecsenius lineatus': {
    image: require('../../assets/reference/ecsenius-lineatus.jpg'), ratio: 500/333,
    title: "EcsenLineatJulienBidet.jpg", author: "Julien Bidet",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ecsenius lividanalis': {
    image: require('../../assets/reference/ecsenius-lividanalis.jpg'), ratio: 500/375,
    title: "Ecsenius_lividanalis_-_Piotr_Lukasik_-_463241461.jpeg", author: "Piotr Lukasik",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Elacatinus figaro': {
    image: require('../../assets/reference/elacatinus-figaro.jpg'), ratio: 500/243,
    title: "Elacatinus_figaro_RZPG.jpg", author: "Rzpguimaraes",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Elacatinus oceanops': {
    image: require('../../assets/reference/elacatinus-oceanops.jpg'), ratio: 500/332,
    title: "Neon_Blue_Goby.jpg", author: "Jmk7",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Eleocharis montevidensis': {
    image: require('../../assets/reference/eleocharis-montevidensis.jpg'), ratio: 500/429,
    title: "Eleocharis_montevidensis_-_Linda_Jo_Conn_-_497723207.jpeg", author: "Linda Jo Conn",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Eleocharis pusilla': {
    image: require('../../assets/reference/eleocharis-pusilla.jpg'), ratio: 500/666,
    title: "Eleocharis_pusilla_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Eucidaris tribuloides': {
    image: require('../../assets/reference/eucidaris-tribuloides.jpg'), ratio: 500/376,
    title: "Eucidaris_tribuloides_(Slate-pencil_Urchin).jpg", author: "Nhobgood ( talk ) Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Euphyllia cristata': {
    image: require('../../assets/reference/euphyllia-cristata.jpg'), ratio: 500/374,
    title: "Euphyllia_cristata,_septa.jpg", author: "Kate Osborne",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Favites pentagona': {
    image: require('../../assets/reference/favites-pentagona.jpg'), ratio: 330/355,
    title: "Favites_pentagona_1.JPG", author: "Josuevg",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Genicanthus bellus': {
    image: require('../../assets/reference/genicanthus-bellus.jpg'), ratio: 339/184,
    title: "Genicanthus_bellus.jpg", author: "Aquafanatic",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Genicanthus lamarck': {
    image: require('../../assets/reference/genicanthus-lamarck.jpg'), ratio: 500/333,
    title: "Pez_ángel_de_Lamarck_(Genicanthus_lamarck),_Anilao,_Filipinas,_2023-08-25,_DD_21.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Glossostigma elatinoides': {
    image: require('../../assets/reference/glossostigma-elatinoides.jpg'), ratio: 500/375,
    title: "Glossostigma_elatinoides_flower.jpg", author: "Murray Fagg",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Gnathophyllum americanum': {
    image: require('../../assets/reference/gnathophyllum-americanum.jpg'), ratio: 330/247,
    title: "Bumblebee_Shrimp.jpg", author: "Chad Ordelheide",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Gobiodon citrinus': {
    image: require('../../assets/reference/gobiodon-citrinus.jpg'), ratio: 500/400,
    title: "Lemon_Goby.jpg", author: "Rob",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Gomphosus varius': {
    image: require('../../assets/reference/gomphosus-varius.jpg'), ratio: 500/375,
    title: "Pacific_bird_wrasse_female_(Gomphosus_varius).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Goniodiscaster scaber': {
    image: require('../../assets/reference/goniodiscaster-scaber.jpg'), ratio: 500/368,
    title: "Biscuit_sea_star_(Goniodiscaster_scaber)_3.jpg", author: "Ria Tan from singapore",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Gymnothorax melatremus': {
    image: require('../../assets/reference/gymnothorax-melatremus.jpg'), ratio: 500/375,
    title: "Dwarf_Moray_iNaturalis.jpg", author: "(c) Ken-ichi Ueda, some rights reserved (CC BY)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Gymnothorax miliaris': {
    image: require('../../assets/reference/gymnothorax-miliaris.jpg'), ratio: 500/376,
    title: "Gymnothorax_miliaris_362043704.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Halichoeres claudia': {
    image: require('../../assets/reference/halichoeres-claudia.jpg'), ratio: 500/375,
    title: "Halichoeres_claudia2.jpg", author: "Reeffish",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Halichoeres cosmetus': {
    image: require('../../assets/reference/halichoeres-cosmetus.jpg'), ratio: 500/312,
    title: "Lábrido_(Halichoeres_cosmetus),_Zanzíbar,_Tanzania,_2024-05-29,_DD_72.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Halichoeres cyanocephalus': {
    image: require('../../assets/reference/halichoeres-cyanocephalus.jpg'), ratio: 500/375,
    title: "Halichoeres_cyanocephalus.jpg", author: "thibaudaronson",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Halichoeres leucurus': {
    image: require('../../assets/reference/halichoeres-leucurus.jpg'), ratio: 500/375,
    title: "Greyhead_wrasse_(Halichoeres_leucurus)_(26632262228).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Heniochus pleurotaenia': {
    image: require('../../assets/reference/heniochus-pleurotaenia.jpg'), ratio: 500/375,
    title: "Heniochus_pleurotaenia_474997405.jpg", author: "Darren Obbard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hippocampus kuda': {
    image: require('../../assets/reference/hippocampus-kuda.jpg'), ratio: 500/666,
    title: "Hal_-_Hippocampus_kuda_-_4.jpg", author: "Emőke Dénes",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hippopus hippopus': {
    image: require('../../assets/reference/hippopus-hippopus.jpg'), ratio: 500/375,
    title: "Hippopus_hippopus_Vanuatu_01.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holacanthus passer': {
    image: require('../../assets/reference/holacanthus-passer.jpg'), ratio: 500/333,
    title: "Pez_ángel_real_(Holacanthus_passer),_Cabo_Pulmo,_Baja_California,_México,_2024-12-19,_DD_25.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Homophyllia bowerbanki': {
    image: require('../../assets/reference/homophyllia-bowerbanki.jpg'), ratio: 500/500,
    title: "Homophyllia_bowerbanki_-_Susan_Prior_-_301724262.jpeg", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hoplolatilus purpureus': {
    image: require('../../assets/reference/hoplolatilus-purpureus.jpg'), ratio: 500/333,
    title: "Hoplolatilus_purpureus.jpg", author: "Jokuyken15",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hoplolatilus starcki': {
    image: require('../../assets/reference/hoplolatilus-starcki.jpg'), ratio: 500/375,
    title: "Bluehead_tilefish_(Hoplolatilus_starcki)_(49188433127).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hydrocotyle tripartita': {
    image: require('../../assets/reference/hydrocotyle-tripartita.jpg'), ratio: 300/225,
    title: "Hydrocotyle_Tripartita_Japan.jpg", author: "Izabela1958",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hydrocotyle verticillata': {
    image: require('../../assets/reference/hydrocotyle-verticillata.jpg'), ratio: 500/333,
    title: "Starr_980601-1501_Hydrocotyle_verticillata.jpg", author: "Forest & Kim Starr",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Hygrophila costata': {
    image: require('../../assets/reference/hygrophila-costata.jpg'), ratio: 500/281,
    title: "Hygrophila_costata_poster_Uruguay.jpg", author: "Andrés González",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Iconaster longimanus': {
    image: require('../../assets/reference/iconaster-longimanus.jpg'), ratio: 330/240,
    title: "Iconaster_longimanus.jpg", author: "Blogie Robillo",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Koumansetta rainfordi': {
    image: require('../../assets/reference/koumansetta-rainfordi.jpg'), ratio: 500/258,
    title: "Rainford_goby_Dec2011.jpg", author: "Tappinen",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Kuhlia mugil': {
    image: require('../../assets/reference/kuhlia-mugil.jpg'), ratio: 500/266,
    title: "Kuhlia_mugil_Kasai_aquarium_1.jpg", author: "Totti",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Lilaeopsis brasiliensis': {
    image: require('../../assets/reference/lilaeopsis-brasiliensis.jpg'), ratio: 500/333,
    title: "Lilaeopsis_brasiliensis_flower_(3).jpg", author: "Averater",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Limnophila aquatica': {
    image: require('../../assets/reference/limnophila-aquatica.jpg'), ratio: 500/373,
    title: "Limnophila_aquatica_a1.jpg", author: "Jerzy Opioła",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Limnophila sessiliflora': {
    image: require('../../assets/reference/limnophila-sessiliflora.jpg'), ratio: 500/948,
    title: "Limnophila_sessiliflora.jpg", author: "kajuko",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Lobophyllia hemprichii': {
    image: require('../../assets/reference/lobophyllia-hemprichii.jpg'), ratio: 330/259,
    title: "Lobophyllia_hemprichii_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ludwigia palustris': {
    image: require('../../assets/reference/ludwigia-palustris.jpg'), ratio: 500/667,
    title: "Starr_070515-7067_Ludwigia_palustris.jpg", author: "Forest & Kim Starr",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Lytechinus variegatus': {
    image: require('../../assets/reference/lytechinus-variegatus.jpg'), ratio: 500/375,
    title: "Lytechinus_variegatus.jpg", author: "© Hans Hillewaert",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Macropharyngodon meleagris': {
    image: require('../../assets/reference/macropharyngodon-meleagris.jpg'), ratio: 500/332,
    title: "MacropharyngMeleagris2MarkRosenstein.jpg", author: "Mark Rosenstein",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Macropharyngodon negrosensis': {
    image: require('../../assets/reference/macropharyngodon-negrosensis.jpg'), ratio: 500/375,
    title: "Black_leopard_wrasse_(Macropharyngodon_negrosensis).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Macropharyngodon ornatus': {
    image: require('../../assets/reference/macropharyngodon-ornatus.jpg'), ratio: 500/375,
    title: "Ornate_wrasse_(Macropharyngodon_ornatus)_(42972597274).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Megathura crenulata': {
    image: require('../../assets/reference/megathura-crenulata.jpg'), ratio: 330/264,
    title: "Megathura_crenulata.jpg", author: "Ed Bierman",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Meiacanthus bundoon': {
    image: require('../../assets/reference/meiacanthus-bundoon.jpg'), ratio: 500/429,
    title: "Meiacanthus_bundoon.jpg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Meiacanthus oualanensis': {
    image: require('../../assets/reference/meiacanthus-oualanensis.jpg'), ratio: 500/333,
    title: "Meiacanthus_oualanensis.jpg", author: "Lonnie Huffman",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Microspathodon chrysurus': {
    image: require('../../assets/reference/microspathodon-chrysurus.jpg'), ratio: 500/321,
    title: "Yellotaildamsel.jpg", author: "Jim Greenfield",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Mithraculus sculptus': {
    image: require('../../assets/reference/mithraculus-sculptus.jpg'), ratio: 330/219,
    title: "Female_Mithraculus_sculptus_Crab.jpg", author: "Mark Loch",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Muraena lentiginosa': {
    image: require('../../assets/reference/muraena-lentiginosa.jpg'), ratio: 500/333,
    title: "Morena_pinta_(Muraena_lentiginosa),_La_Paz,_Baja_California,_México,_2024-12-20,_DD_85.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Myripristis jacobus': {
    image: require('../../assets/reference/myripristis-jacobus.jpg'), ratio: 500/315,
    title: "Monaco.Musée_océanographique039.jpg", author: "Georges Jansoone ( JoJan )",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Naso brevirostris': {
    image: require('../../assets/reference/naso-brevirostris.jpg'), ratio: 500/333,
    title: "Pez_unicornio_de_nariz_corta_(Naso_brevirostris),_mar_Rojo,_Egipto,_2023-04-15,_DD_61.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Naso elegans': {
    image: require('../../assets/reference/naso-elegans.jpg'), ratio: 500/328,
    title: "Pez_unicornio_elegante_(Naso_elegans),_mar_Rojo,_Egipto,_2023-04-17,_DD_78.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Naso lituratus': {
    image: require('../../assets/reference/naso-lituratus.jpg'), ratio: 500/301,
    title: "Naso_lituratus_Gratwicke.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neocaridina davidi': {
    image: require('../../assets/reference/neocaridina-davidi.jpg'), ratio: 500/333,
    title: "Red_Cherry_Shrimp_1.jpg", author: "TheJammingYam at English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Neoglyphidodon melas': {
    image: require('../../assets/reference/neoglyphidodon-melas.jpg'), ratio: 500/375,
    title: "Black_damsel_(Neoglyphidodon_melas)_(46091586424).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neoglyphidodon nigroris': {
    image: require('../../assets/reference/neoglyphidodon-nigroris.jpg'), ratio: 500/375,
    title: "Scarface_damsel_(Neoglyphidodon_nigroris)_(48652010391).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Nymphoides hydrophylla': {
    image: require('../../assets/reference/nymphoides-hydrophylla.jpg'), ratio: 500/375,
    title: "Nymphoides_hydrophylla.jpg", author: "self-made",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ogcocephalus corniger': {
    image: require('../../assets/reference/ogcocephalus-corniger.jpg'), ratio: 500/357,
    title: "Longnose_batfish.jpg", author: "Betty Wills (Atsme)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Omobranchus anolius': {
    image: require('../../assets/reference/omobranchus-anolius.jpg'), ratio: 500/333,
    title: "OmobranchAnol2RLS.jpg", author: "Ian V. Shaw/Reef Life Survey",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Ophiocoma echinata': {
    image: require('../../assets/reference/ophiocoma-echinata.jpg'), ratio: 500/375,
    title: "Hadovica_Ophiocoma_echinata.jpg", author: "Jaro Nemcok",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ostorhinchus compressus': {
    image: require('../../assets/reference/ostorhinchus-compressus.jpg'), ratio: 500/375,
    title: "Splitband_cardinalfish_(Ostorhinchus_compressus)_(47503464222).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paracentropyge multifasciata': {
    image: require('../../assets/reference/paracentropyge-multifasciata.jpg'), ratio: 500/407,
    title: "Centropyge_multifasciata.jpg", author: "desertnaturalist",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Percnon gibbesi': {
    image: require('../../assets/reference/percnon-gibbesi.jpg'), ratio: 330/248,
    title: "Percnon_gibbesi_Linosa_053.jpg", author: "tato grasso",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pholidichthys leucotaenia': {
    image: require('../../assets/reference/pholidichthys-leucotaenia.jpg'), ratio: 500/333,
    title: "Pholidichthys_leucotaenia_1.jpg", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Plectranthias inermis': {
    image: require('../../assets/reference/plectranthias-inermis.jpg'), ratio: 500/375,
    title: "Plectranthias_inermis.jpg", author: "Nat Tarbox",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Plesiastrea versipora': {
    image: require('../../assets/reference/plesiastrea-versipora.jpg'), ratio: 330/247,
    title: "Plesiastrea_versipora,_in_situ.jpg", author: "Benzoni, F.",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pocillopora damicornis': {
    image: require('../../assets/reference/pocillopora-damicornis.jpg'), ratio: 330/247,
    title: "Pocillopora_damicornis_Landaagiraavaru.JPG", author: "Ahmed Abdul Rahman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Poecilia sphenops': {
    image: require('../../assets/reference/poecilia-sphenops.jpg'), ratio: 500/260,
    title: "Poecilia_sphenops,_Florida,_US_imported_from_iNaturalist_photo_487744119.jpeg", author: "(c) James-LaFontaine, some rights reserved (CC BY)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Poecilia wingei': {
    image: require('../../assets/reference/poecilia-wingei.jpg'), ratio: 500/336,
    title: "Poecilia_wingei_Campoma_male_021en_20130303.jpg", author: "Emilio17",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pogonoperca punctata': {
    image: require('../../assets/reference/pogonoperca-punctata.jpg'), ratio: 330/247,
    title: "Pogonoperca_punctata.jpg", author: "Citron",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Polycarpa aurata': {
    image: require('../../assets/reference/polycarpa-aurata.jpg'), ratio: 330/440,
    title: "Triphyllozoon_inornatum_(Bryozoan)_and_Polycarpa_aurata_(Sea_quirt).jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pomacanthus asfur': {
    image: require('../../assets/reference/pomacanthus-asfur.jpg'), ratio: 500/344,
    title: "Pomacanthus_asfur_2.jpg", author: "Thatfishplace/thatpetplace",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pomacanthus maculosus': {
    image: require('../../assets/reference/pomacanthus-maculosus.jpg'), ratio: 500/333,
    title: "Pez_ángel_de_barra_amarilla_(Pomacanthus_maculosus),_parque_nacional_Ras_Muhammad,_Egipto,_2022-03-26,_DD_138.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pomacanthus navarchus': {
    image: require('../../assets/reference/pomacanthus-navarchus.jpg'), ratio: 500/375,
    title: "Bluegirdled_angelfish_(Pomacanthus_navarchus)_(46982094954).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pomacanthus semicirculatus': {
    image: require('../../assets/reference/pomacanthus-semicirculatus.jpg'), ratio: 330/297,
    title: "Pomacanthus_semicirculatus_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pomacanthus xanthometopon': {
    image: require('../../assets/reference/pomacanthus-xanthometopon.jpg'), ratio: 500/368,
    title: "Pomacanthus_xanthometopon_2.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pomacanthus zonipectus': {
    image: require('../../assets/reference/pomacanthus-zonipectus.jpg'), ratio: 500/343,
    title: "Pomacanthus_zonipectus_240870066_(cropped).jpg", author: "Alberto Alcalá",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Pomacentrus alleni': {
    image: require('../../assets/reference/pomacentrus-alleni.jpg'), ratio: 500/333,
    title: "PomacentAlleniGRA.jpg", author: "Gerald R. Allen",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pomacentrus coelestis': {
    image: require('../../assets/reference/pomacentrus-coelestis.jpg'), ratio: 500/333,
    title: "Damisela_neón_(Pomacentrus_coelestis),_Anilao,_Filipinas,_2023-08-23,_DD_46.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pomacentrus vaiuli': {
    image: require('../../assets/reference/pomacentrus-vaiuli.jpg'), ratio: 500/333,
    title: "PomacentVaiuliRLS2.jpg", author: "Andrew J. Green / Reef life Survey",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Priolepis nocturna': {
    image: require('../../assets/reference/priolepis-nocturna.jpg'), ratio: 500/266,
    title: "Priolepis_nocturna.jpg", author: "Tristan Lougher",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Protoreaster nodosus': {
    image: require('../../assets/reference/protoreaster-nodosus.jpg'), ratio: 465/441,
    title: "Bio.barnstar01.jpg", author: "JoJan at English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Protula bispiralis': {
    image: require('../../assets/reference/protula-bispiralis.jpg'), ratio: 500/320,
    title: "Red_fanworm1.jpg", author: "Seascapeza",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pseudanthias bimaculatus': {
    image: require('../../assets/reference/pseudanthias-bimaculatus.jpg'), ratio: 288/281,
    title: "Pseudanthias_bimaculatus.jpg", author: "Jediknight95758 at English Wikipedia",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pseudanthias huchtii': {
    image: require('../../assets/reference/pseudanthias-huchtii.jpg'), ratio: 500/393,
    title: "Threadfin_anthias_male.jpg", author: "Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pseudanthias rubrizonatus': {
    image: require('../../assets/reference/pseudanthias-rubrizonatus.jpg'), ratio: 500/333,
    title: "PseudanthRubrizonatus3Izuzuki.jpg", author: "Izuzuki / http://www.izuzuki.com/",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pseudobalistes fuscus': {
    image: require('../../assets/reference/pseudobalistes-fuscus.jpg'), ratio: 500/333,
    title: "Pez_ballesta_veteado_(Pseudobalistes_fuscus),_Nosy_Antanimora,_Madagascar,_2025-09-15,_DD_77.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudochromis aldabraensis': {
    image: require('../../assets/reference/pseudochromis-aldabraensis.jpg'), ratio: 500/500,
    title: "Perca_enana_de_Aldabra_(Pseudochromis_aldabraensis),_islas_Ad_Dimaniyat,_Omán,_2024-08-15,_DD_55.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudochromis dilectus': {
    image: require('../../assets/reference/pseudochromis-dilectus.jpg'), ratio: 500/312,
    title: "Dilectis_dottyback.jpg", author: "RatioTile",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudochromis fridmani': {
    image: require('../../assets/reference/pseudochromis-fridmani.jpg'), ratio: 500/333,
    title: "Perca_enana_de_Fridman_(Pseudochromis_fridmani),_Yeda,_Arabia_Saudita,_2025-05-19,_DD_41.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ptereleotris hanae': {
    image: require('../../assets/reference/ptereleotris-hanae.jpg'), ratio: 500/375,
    title: "HanaHZyg.jpg", author: "Izuzuki",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ptereleotris microlepis': {
    image: require('../../assets/reference/ptereleotris-microlepis.jpg'), ratio: 500/333,
    title: "Ptereleotris_microlepis_Greeneye_Dartgoby.jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pterois mombasae': {
    image: require('../../assets/reference/pterois-mombasae.jpg'), ratio: 500/333,
    title: "Pez_león_de_Mombasa_(Pterois_mombasae),_islas_Ad_Dimaniyat,_Omán,_2024-08-13,_DD_42.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Rhinecanthus assasi': {
    image: require('../../assets/reference/rhinecanthus-assasi.jpg'), ratio: 500/333,
    title: "Pez_ballesta_picasso_arábigo_(Rhinecanthus_assasi),_mar_Rojo,_Egipto,_2023-04-18,_DD_22.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Saron marmoratus': {
    image: require('../../assets/reference/saron-marmoratus.jpg'), ratio: 330/330,
    title: "Camarón_marmolado_(Saron_marmoratus),_Anilao,_Filipinas,_2023-08-22,_DD_267.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Seriatopora hystrix': {
    image: require('../../assets/reference/seriatopora-hystrix.jpg'), ratio: 330/293,
    title: "Seriatopora_hystrix.jpg", author: "Faol",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Serranus baldwini': {
    image: require('../../assets/reference/serranus-baldwini.jpg'), ratio: 330/247,
    title: "Serranidae_-_Serranus_baldwini.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Serranus tigrinus': {
    image: require('../../assets/reference/serranus-tigrinus.jpg'), ratio: 500/333,
    title: "Harlequin_Bass_(Serranus_tigrinus).jpg", author: "Cliff",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Serranus tortugarum': {
    image: require('../../assets/reference/serranus-tortugarum.jpg'), ratio: 500/333,
    title: "Hal_-_Serranus_tortugarum_-_2.jpg", author: "Emőke Dénes",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Siganus punctatus': {
    image: require('../../assets/reference/siganus-punctatus.jpg'), ratio: 500/375,
    title: "Gold-spotted_rabbitfish_(Siganus_punctatus).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Siganus spinus': {
    image: require('../../assets/reference/siganus-spinus.jpg'), ratio: 500/375,
    title: "Scribbled_rabbitfish_(Siganus_spinus)_(28822254937).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Sinularia flexibilis': {
    image: require('../../assets/reference/sinularia-flexibilis.jpg'), ratio: 500/333,
    title: "Sinularia_flexibilis.jpg", author: "Albert kok",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Sphaeramia nematoptera': {
    image: require('../../assets/reference/sphaeramia-nematoptera.jpg'), ratio: 500/316,
    title: "Pajama_cardinal_fish_Sphaeramia_nematoptera.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Stichodactyla tapetum': {
    image: require('../../assets/reference/stichodactyla-tapetum.jpg'), ratio: 330/247,
    title: "Stichodactyla_tapetum,_Koh_Phangan_3.jpg", author: "Chaloklum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Stonogobiops dracula': {
    image: require('../../assets/reference/stonogobiops-dracula.jpg'), ratio: 500/306,
    title: "Dracula_shrimpgoby.jpg", author: "RatioTile",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Stylophora pistillata': {
    image: require('../../assets/reference/stylophora-pistillata.jpg'), ratio: 330/219,
    title: "Corail_Stylophora_pistillata.jpg", author: "ALLEMAND D",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Thalassoma amblycephalum': {
    image: require('../../assets/reference/thalassoma-amblycephalum.jpg'), ratio: 500/375,
    title: "KogashiraBRnup.jpg", author: "Izuzuki",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Thalassoma bifasciatum': {
    image: require('../../assets/reference/thalassoma-bifasciatum.jpg'), ratio: 500/290,
    title: "Lábrido_(Thalassoma_bifasciatum),_San_Pedro,_Belice,_2025-12-18,_DD_14.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Thayeria boehlkei': {
    image: require('../../assets/reference/thayeria-boehlkei.jpg'), ratio: 500/254,
    title: "Thayeria_boehlkei.jpg", author: "Andrew Gray",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Thor amboinensis': {
    image: require('../../assets/reference/thor-amboinensis.jpg'), ratio: 500/393,
    title: "Squat_shrimp_Nick_Hobgood.jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Tigrigobius multifasciatus': {
    image: require('../../assets/reference/tigrigobius-multifasciatus.jpg'), ratio: 500/337,
    title: "Green_Banded_Goby_in_Captivity.jpg", author: "Frostyjayjay",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Tridacna derasa': {
    image: require('../../assets/reference/tridacna-derasa.jpg'), ratio: 330/245,
    title: "Tridacna_derasa_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Tripneustes gratilla': {
    image: require('../../assets/reference/tripneustes-gratilla.jpg'), ratio: 330/248,
    title: "Collector_urchin.jpg", author: "Diver vincent",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Turbinaria peltata': {
    image: require('../../assets/reference/turbinaria-peltata.jpg'), ratio: 500/375,
    title: "Turbinaria_peltata.jpeg", author: "Ryan McMinds",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Xanthichthys mento': {
    image: require('../../assets/reference/xanthichthys-mento.jpg'), ratio: 500/375,
    title: "Xanthichthys_mento_at_Waikiki_Aquarium-01.jpg", author: "Davidng913",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Zebrasoma desjardinii': {
    image: require('../../assets/reference/zebrasoma-desjardinii.jpg'), ratio: 500/375,
    title: "Acanthuridae_-_Zebrasoma_desjardinii.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Zebrasoma rostratum': {
    image: require('../../assets/reference/zebrasoma-rostratum.jpg'), ratio: 500/375,
    title: "Zebrasoma_rostratum_Tubuai.jpg", author: "natomik",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Zebrasoma xanthurum': {
    image: require('../../assets/reference/zebrasoma-xanthurum.jpg'), ratio: 500/314,
    title: "Zebrasoma_xanthurum2.JPG", author: "Gdiggers",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Abramites hypselonotus': {
    image: require('../../assets/reference/abramites-hypselonotus.jpg'), ratio: 330/329,
    title: "Abramites_hypselonotus.jpg", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Abudefduf saxatilis': {
    image: require('../../assets/reference/abudefduf-saxatilis.jpg'), ratio: 330/284,
    title: "Abudefduf_saxatilis.jpg", author: "cralize",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Acestrorhynchus falcatus': {
    image: require('../../assets/reference/acestrorhynchus-falcatus.jpg'), ratio: 500/214,
    title: "Acestrorhynchus_falcatus_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Alestopetersius caudalis': {
    image: require('../../assets/reference/alestopetersius-caudalis.jpg'), ratio: 330/164,
    title: "Alestopetersius_caudalis.jpg", author: "Zaire at German Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Alfaro cultratus': {
    image: require('../../assets/reference/alfaro-cultratus.jpg'), ratio: 500/333,
    title: "Alfaro_cultratus.jpg", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Altolamprologus calvus': {
    image: require('../../assets/reference/altolamprologus-calvus.jpg'), ratio: 500/333,
    title: "Altolamprologus_calvus_-_Perlhuhn-Buntbarsch.jpg", author: "5snake5",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Altolamprologus compressiceps': {
    image: require('../../assets/reference/altolamprologus-compressiceps.jpg'), ratio: 500/334,
    title: "Altolamprologus_compressiceps_-_Karlsruhe_Zoo_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amatitlania sajica': {
    image: require('../../assets/reference/amatitlania-sajica.jpg'), ratio: 500/370,
    title: "Amatitlania_sajica.jpg", author: "Mattias Lindblad",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Amia calva': {
    image: require('../../assets/reference/amia-calva.jpg'), ratio: 500/168,
    title: "Amia_calva_3.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amphiprion frenatus': {
    image: require('../../assets/reference/amphiprion-frenatus.jpg'), ratio: 330/220,
    title: "Tomato_clownfish_Amphiprion_frenatus.jpg", author: "Lonnie Huffman",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Amphiprion melanopus': {
    image: require('../../assets/reference/amphiprion-melanopus.jpg'), ratio: 330/237,
    title: "Amphiprion_melanopus_in_Entacmaea_quadricolor.jpg", author: "Richard Ling",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Amphiprion ocellaris': {
    image: require('../../assets/reference/amphiprion-ocellaris.jpg'), ratio: 500/379,
    title: "Clownfish_(Amphiprion_ocellaris).jpg", author: "Jenny from Taipei",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Anableps anableps': {
    image: require('../../assets/reference/anableps-anableps.jpg'), ratio: 500/332,
    title: "Anableps_anableps_qtl1.jpg", author: "Quartl",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Andinoacara rivulatus': {
    image: require('../../assets/reference/andinoacara-rivulatus.jpg'), ratio: 500/338,
    title: "Andinoacara_rivulatus_-_20061112.jpg", author: "MidgleyDJ at en.wikipedia",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Aphyosemion striatum': {
    image: require('../../assets/reference/aphyosemion-striatum.jpg'), ratio: 500/375,
    title: "Aphyosemion_striatum_pair.jpg", author: "Alexander Prokoshev",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Apistogramma bitaeniata': {
    image: require('../../assets/reference/apistogramma-bitaeniata.jpg'), ratio: 500/315,
    title: "Apistogramma_bitaeniata.jpg", author: "Britzke",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Apistogramma borellii': {
    image: require('../../assets/reference/apistogramma-borellii.jpg'), ratio: 500/309,
    title: "Apistogramma_borellii.jpg", author: "Gordon Axmann",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Apistogramma nijsseni': {
    image: require('../../assets/reference/apistogramma-nijsseni.jpg'), ratio: 500/348,
    title: "Apistogramma_nijsseni_(f).jpg", author: "Sascha Biedermann",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Apistogramma trifasciata': {
    image: require('../../assets/reference/apistogramma-trifasciata.jpg'), ratio: 500/501,
    title: "Apistogramma_trifasciata.jpg", author: "oencage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Aplocheilus panchax': {
    image: require('../../assets/reference/aplocheilus-panchax.jpg'), ratio: 500/375,
    title: "Aplocheilus_panchax.jpeg", author: "Ahsan_al_hidayat",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Aspidoras fuscoguttatus': {
    image: require('../../assets/reference/aspidoras-fuscoguttatus.jpg'), ratio: 500/375,
    title: "Aspidoras_fuscoguttatus.jpg", author: "Juan Felipe",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Astronotus ocellatus': {
    image: require('../../assets/reference/astronotus-ocellatus.jpg'), ratio: 500/297,
    title: "Astronotus_ocellatus_-_side_(aka).jpg", author: "André Karwath aka Aka",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Astyanax mexicanus': {
    image: require('../../assets/reference/astyanax-mexicanus.jpg'), ratio: 330/201,
    title: "Astyanax_mexicanus,_Palmiarnia_Poznańska.jpg", author: "Pmalkowski ( talk ) ( Uploads )",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Aulonocara hansbaenschi': {
    image: require('../../assets/reference/aulonocara-hansbaenschi.jpg'), ratio: 330/184,
    title: "Aulonocara_hansbaenschi_RB3.jpg", author: "Radomil",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Aulonocara steveni': {
    image: require('../../assets/reference/aulonocara-steveni.jpg'), ratio: 330/166,
    title: "Aulonocara_steveni_Usisya.jpg", author: "Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Aulonocara stuartgranti': {
    image: require('../../assets/reference/aulonocara-stuartgranti.jpg'), ratio: 330/220,
    title: "Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya.jpg", author: "Photograph by Mike Peel ( www.mikepeel.net ).",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Balistoides conspicillum': {
    image: require('../../assets/reference/balistoides-conspicillum.jpg'), ratio: 500/273,
    title: "Clown_Triggerfish_Balistoides_conspicillum_Side_1888px.jpg", author: "Photo by and (C)2007 Derek Ramsey ( Ram-Man )",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Beaufortia kweichowensis': {
    image: require('../../assets/reference/beaufortia-kweichowensis.jpg'), ratio: 500/529,
    title: "Beaufortia_kweichowensis.jpg", author: "Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Belonesox belizanus': {
    image: require('../../assets/reference/belonesox-belizanus.jpg'), ratio: 500/296,
    title: "Belonesox_belizanus_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Belontia signata': {
    image: require('../../assets/reference/belontia-signata.jpg'), ratio: 500/248,
    title: "Belontia_signata_-_Wilhelma_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Betta burdigala': {
    image: require('../../assets/reference/betta-burdigala.jpg'), ratio: 500/334,
    title: "Betta_Burdigala.jpg", author: "YIE BABEL",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Betta coccina': {
    image: require('../../assets/reference/betta-coccina.jpg'), ratio: 500/333,
    title: "Betta_coccina_\"Jambi-Sumatra\".JPG", author: "Parostoteles",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Betta imbellis': {
    image: require('../../assets/reference/betta-imbellis.jpg'), ratio: 500/375,
    title: "Betta_imbellis_(male)_20100512_2.jpg", author: "DefenderRegina",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Betta persephone': {
    image: require('../../assets/reference/betta-persephone.jpg'), ratio: 500/375,
    title: "Betta_persephone_1.jpg", author: "Martin Fischer Parostoteles",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Betta smaragdina': {
    image: require('../../assets/reference/betta-smaragdina.jpg'), ratio: 500/333,
    title: "Betta_smaragdina_pair1.jpg", author: "-- Acapella 09:31, 31 December 2006 (UTC)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Bispira brunnea': {
    image: require('../../assets/reference/bispira-brunnea.jpg'), ratio: 500/376,
    title: "Bispira_brunnea_(Social_Feather_Duster_Worm).jpg", author: "Nhobgood ( talk ) Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Boraras brigittae': {
    image: require('../../assets/reference/boraras-brigittae.jpg'), ratio: 500/333,
    title: "Boraras_brigittae.jpg", author: "Atulbhats",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Botia dario': {
    image: require('../../assets/reference/botia-dario.jpg'), ratio: 500/333,
    title: "Botia_dario.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Botia histrionica': {
    image: require('../../assets/reference/botia-histrionica.jpg'), ratio: 500/250,
    title: "Botia_histrionica.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Boulengerella maculata': {
    image: require('../../assets/reference/boulengerella-maculata.jpg'), ratio: 500/128,
    title: "Boulengerella_maculata_-_Karlsruhe_Zoo_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Boulengerochromis microlepis': {
    image: require('../../assets/reference/boulengerochromis-microlepis.jpg'), ratio: 500/264,
    title: "DKoehl_Boulengerochromis_microlepis.jpg", author: "Dan Koehl",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Callichthys callichthys': {
    image: require('../../assets/reference/callichthys-callichthys.jpg'), ratio: 330/134,
    title: "Callichthys_callichthys.JPG", author: "CHUCAO",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Calloplesiops altivelis': {
    image: require('../../assets/reference/calloplesiops-altivelis.jpg'), ratio: 330/220,
    title: "Calloplesiops_altivelis_Comet.jpg", author: "Lonnie Huffman",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Catalaphyllia jardinei': {
    image: require('../../assets/reference/catalaphyllia-jardinei.jpg'), ratio: 500/400,
    title: "Elegance-coral-catalaphyllia-jardinei.jpg", author: "Kazvorpal",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Centropyge acanthops': {
    image: require('../../assets/reference/centropyge-acanthops.jpg'), ratio: 330/258,
    title: "Centropyge_acanthops_Réunion.JPG", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Centropyge argi': {
    image: require('../../assets/reference/centropyge-argi.jpg'), ratio: 500/338,
    title: "Cherub_fish_Centropyge_argi.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Centropyge bispinosa': {
    image: require('../../assets/reference/centropyge-bispinosa.jpg'), ratio: 330/230,
    title: "Centropyge_bispinosa_1.jpg", author: "Jenny (JennyHuang) from Taipei",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Centropyge flavissima': {
    image: require('../../assets/reference/centropyge-flavissima.jpg'), ratio: 330/176,
    title: "Centropyge_flavissima.JPG", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Cetopsis coecutiens': {
    image: require('../../assets/reference/cetopsis-coecutiens.jpg'), ratio: 500/158,
    title: "The_whale_candiru_Cetopsis_coecutiens.jpg", author: "Jansen Zuanon & Efrem J. G. Ferreira",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chaetodon semilarvatus': {
    image: require('../../assets/reference/chaetodon-semilarvatus.jpg'), ratio: 330/247,
    title: "Chaetodon_semilarvatus_by_Konstanze_Löwe.JPG", author: "Konstanze Löwe",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Chaetodon striatus': {
    image: require('../../assets/reference/chaetodon-striatus.jpg'), ratio: 500/375,
    title: "Chaetodon_striatus_Brasil.jpg", author: "Bernard E. Picton",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Chaetodon unimaculatus': {
    image: require('../../assets/reference/chaetodon-unimaculatus.jpg'), ratio: 330/357,
    title: "Chaetodon_unimaculatus_1.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodontoplus duboulayi': {
    image: require('../../assets/reference/chaetodontoplus-duboulayi.jpg'), ratio: 500/338,
    title: "Chaetodontoplus_duboulayi.jpg", author: "Michael K. Oliver, Ph.D.",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chalinochromis brichardi': {
    image: require('../../assets/reference/chalinochromis-brichardi.jpg'), ratio: 500/356,
    title: "Chalinochromis_Brichardi_pair.jpg", author: "Entelognathus",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Channa aurantimaculata': {
    image: require('../../assets/reference/channa-aurantimaculata.jpg'), ratio: 500/273,
    title: "Channa_aurantimaculata-_lateral.jpg", author: "5snake5",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Channa lucius': {
    image: require('../../assets/reference/channa-lucius.jpg'), ratio: 500/375,
    title: "Channa_lucius_2.jpg", author: "Ahsan_al_hidayat",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Channa micropeltes': {
    image: require('../../assets/reference/channa-micropeltes.jpg'), ratio: 500/333,
    title: "Channa_micropeltes,.jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Channa pleurophthalma': {
    image: require('../../assets/reference/channa-pleurophthalma.jpg'), ratio: 500/375,
    title: "Channidae_-_Channa_pleurophthalma.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chilodus punctatus': {
    image: require('../../assets/reference/chilodus-punctatus.jpg'), ratio: 330/313,
    title: "Chilodus_punctatus.jpg", author: "Jörn",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Chitala blanci': {
    image: require('../../assets/reference/chitala-blanci.jpg'), ratio: 500/339,
    title: "Chitala_blanci.jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chitala ornata': {
    image: require('../../assets/reference/chitala-ornata.jpg'), ratio: 500/315,
    title: "Chitala_ornata.jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chrysiptera parasema': {
    image: require('../../assets/reference/chrysiptera-parasema.jpg'), ratio: 500/422,
    title: "Chrysiptera_parasema.JPG", author: "Brian Ong",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chrysiptera talboti': {
    image: require('../../assets/reference/chrysiptera-talboti.jpg'), ratio: 500/282,
    title: "Chrysiptera_talboti_-_Demoiselle_de_Talbot_-_Aqua_Porte_Dorée_02.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cichla orinocensis': {
    image: require('../../assets/reference/cichla-orinocensis.jpg'), ratio: 500/333,
    title: "Cichla_orinocensis_203639774.jpg", author: "Whaldener Endo",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Cirrhitichthys aprinus': {
    image: require('../../assets/reference/cirrhitichthys-aprinus.jpg'), ratio: 500/375,
    title: "Cirrhitichthys_aprinus.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Cirrhitichthys oxycephalus': {
    image: require('../../assets/reference/cirrhitichthys-oxycephalus.jpg'), ratio: 500/333,
    title: "Cirrhitichthys_oxycephalus_1.jpg", author: "LASZLO ILYES from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Colochirus robustus': {
    image: require('../../assets/reference/colochirus-robustus.jpg'), ratio: 500/375,
    title: "Sea_cucumber_yellow_komodo.jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Copadichromis azureus': {
    image: require('../../assets/reference/copadichromis-azureus.jpg'), ratio: 500/330,
    title: "Copadichromis_azureus.jpg", author: "Greg Hume",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Copella arnoldi': {
    image: require('../../assets/reference/copella-arnoldi.jpg'), ratio: 330/241,
    title: "Copella_arnoldi.jpg", author: "Zikamoi",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Corydoras acutus': {
    image: require('../../assets/reference/corydoras-acutus.jpg'), ratio: 500/247,
    title: "Corydoras_acutus_by_Frank_M._Greco.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Corydoras geoffroy': {
    image: require('../../assets/reference/corydoras-geoffroy.jpg'), ratio: 500/333,
    title: "Corydoras_geoffroy_32551224.jpg", author: "karsten_s",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Corydoras semiaquilus': {
    image: require('../../assets/reference/corydoras-semiaquilus.jpg'), ratio: 500/337,
    title: "Corydoras_semiaquilus_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cryptocentrus cinctus': {
    image: require('../../assets/reference/cryptocentrus-cinctus.jpg'), ratio: 330/220,
    title: "Cryptocentrus_cinctus.JPG", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Ctenochaetus strigosus': {
    image: require('../../assets/reference/ctenochaetus-strigosus.jpg'), ratio: 330/246,
    title: "Ctenochaetus_strigosus_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cynotilapia afra': {
    image: require('../../assets/reference/cynotilapia-afra.jpg'), ratio: 330/211,
    title: "Cynotilapia_afra.jpg", author: "Alexandra Tyers",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Cyphotilapia gibberosa': {
    image: require('../../assets/reference/cyphotilapia-gibberosa.jpg'), ratio: 500/342,
    title: "Cyphotilapia_gibberosa_-_GRB.jpg", author: "George Berninger",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cyrtocara moorii': {
    image: require('../../assets/reference/cyrtocara-moorii.jpg'), ratio: 500/375,
    title: "Cyrtocara_moorii.jpg", author: "Riftreef at English Wikipedia",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Danio choprae': {
    image: require('../../assets/reference/danio-choprae.jpg'), ratio: 330/220,
    title: "Glowlight_Danio_-_Danio_Choprae.JPG", author: "Sergev1001",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Danio kerri': {
    image: require('../../assets/reference/danio-kerri.jpg'), ratio: 330/220,
    title: "Danio_kerri.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Danio kyathit': {
    image: require('../../assets/reference/danio-kyathit.jpg'), ratio: 330/245,
    title: "Danio_kyathit.jpg", author: "Il le faut",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Danio nigrofasciatus': {
    image: require('../../assets/reference/danio-nigrofasciatus.jpg'), ratio: 500/250,
    title: "Danio_nigrofasciatus.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Danio tinwini': {
    image: require('../../assets/reference/danio-tinwini.jpg'), ratio: 500/375,
    title: "Danio_tinwini_sparring_males.jpg", author: "AverageWalrus",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Dario dario': {
    image: require('../../assets/reference/dario-dario.jpg'), ratio: 500/453,
    title: "Dario_dario_male.jpg", author: "ATuin-hek at English Wikipedia",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Datnioides polota': {
    image: require('../../assets/reference/datnioides-polota.jpg'), ratio: 500/333,
    title: "Datnioides_polota_(Hamilton,_1822).jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Dawkinsia arulius': {
    image: require('../../assets/reference/dawkinsia-arulius.jpg'), ratio: 500/327,
    title: "Dawkinsia_arulius_-Marcus_Knight.jpg", author: "Marcus Knight",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Dendrochirus zebra': {
    image: require('../../assets/reference/dendrochirus-zebra.jpg'), ratio: 500/358,
    title: "Pterois_zebra.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Devario aequipinnatus': {
    image: require('../../assets/reference/devario-aequipinnatus.jpg'), ratio: 500/375,
    title: "Devario_aequipinnatus.JPG", author: "Faucon",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Dimidiochromis compressiceps': {
    image: require('../../assets/reference/dimidiochromis-compressiceps.jpg'), ratio: 330/247,
    title: "Cichlidae_-_Dimidiochromis_compressiceps.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Distichodus sexfasciatus': {
    image: require('../../assets/reference/distichodus-sexfasciatus.jpg'), ratio: 330/248,
    title: "Distichodontidae_-_Distichodus_sexfasciatus.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ecsenius midas': {
    image: require('../../assets/reference/ecsenius-midas.jpg'), ratio: 330/123,
    title: "Ecsenius_midas001.jpg", author: "Georges Jansoone ( JoJan )",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Ecsenius stigmatura': {
    image: require('../../assets/reference/ecsenius-stigmatura.jpg'), ratio: 330/220,
    title: "Ecsenius_stigmatura.jpg", author: "I, Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Elassoma evergladei': {
    image: require('../../assets/reference/elassoma-evergladei.jpg'), ratio: 500/336,
    title: "Pygmy_Sunfish,_Elassoma_evergladei.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Enneacanthus chaetodon': {
    image: require('../../assets/reference/enneacanthus-chaetodon.jpg'), ratio: 330/219,
    title: "Enneacanthus_chaetodon_02.jpg", author: "Tino Strauss",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Entacmaea quadricolor': {
    image: require('../../assets/reference/entacmaea-quadricolor.jpg'), ratio: 500/333,
    title: "Quadricolor.jpg", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Epalzeorhynchos bicolor': {
    image: require('../../assets/reference/epalzeorhynchos-bicolor.jpg'), ratio: 500/375,
    title: "Epalzeorhynchos_bicolor2.jpg", author: "Astellar87",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Epinephelus flavocaeruleus': {
    image: require('../../assets/reference/epinephelus-flavocaeruleus.jpg'), ratio: 330/247,
    title: "Epinephelus_flavocaeruleus_juvénile.JPG", author: "Sébastien Vasquez",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Etroplus canarensis': {
    image: require('../../assets/reference/etroplus-canarensis.jpg'), ratio: 500/334,
    title: "Etroplus_canarensis.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Euphyllia divisa': {
    image: require('../../assets/reference/euphyllia-divisa.jpg'), ratio: 330/220,
    title: "Euphyllia_divisa.jpg", author: "Gdiggers",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Fromia indica': {
    image: require('../../assets/reference/fromia-indica.jpg'), ratio: 500/375,
    title: "Fromia_indica_Landaagiraavaru.JPG", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fundulus chrysotus': {
    image: require('../../assets/reference/fundulus-chrysotus.jpg'), ratio: 500/250,
    title: "Golden_topminnow_(Fundulus_chrysotus)_Mississippi_(August_2014).jpg", author: "Fredlyfish4",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Gasteropelecus sternicla': {
    image: require('../../assets/reference/gasteropelecus-sternicla.jpg'), ratio: 330/274,
    title: "Gasteropelecus_sternicla.JPG", author: "Neale Monks at the English-language Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Gastromyzon ctenocephalus': {
    image: require('../../assets/reference/gastromyzon-ctenocephalus.jpg'), ratio: 330/179,
    title: "Gastromyzon_ctenocephalus1.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Geophagus altifrons': {
    image: require('../../assets/reference/geophagus-altifrons.jpg'), ratio: 500/376,
    title: "Cichlidae_-_Geophagus_altifrons.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Geophagus brasiliensis': {
    image: require('../../assets/reference/geophagus-brasiliensis.jpg'), ratio: 500/282,
    title: "Geophagus_brasiliensis.jpg", author: "Christoph.fr",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Girardinus metallicus': {
    image: require('../../assets/reference/girardinus-metallicus.jpg'), ratio: 500/333,
    title: "Girardinus_metallicus_(metal_girardinus).jpg", author: "Livebearerguy",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Glossamia aprion': {
    image: require('../../assets/reference/glossamia-aprion.jpg'), ratio: 330/219,
    title: "Glossamia_aprion.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Glossolepis wanamensis': {
    image: require('../../assets/reference/glossolepis-wanamensis.jpg'), ratio: 500/360,
    title: "Glossolepis_wanamensis.jpg", author: "Roan Art at English Wikipedia",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Gobiodon okinawae': {
    image: require('../../assets/reference/gobiodon-okinawae.jpg'), ratio: 500/461,
    title: "Yellow_clown_goby.jpg", author: "Marie Moyer",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Gramma loreto': {
    image: require('../../assets/reference/gramma-loreto.jpg'), ratio: 500/333,
    title: "3757_aquaimages.jpg", author: "Aquaimages at en.wikipedia",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Gymnocorymbus ternetzi': {
    image: require('../../assets/reference/gymnocorymbus-ternetzi.jpg'), ratio: 500/493,
    title: "Adulter_Trauermantelsalmer-Gymnocorymbus_ternetzi.jpg", author: "D.W.",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Gymnothorax fimbriatus': {
    image: require('../../assets/reference/gymnothorax-fimbriatus.jpg'), ratio: 500/667,
    title: "Gymnothorax_fimbriatus.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Haplochromis aeneocolor': {
    image: require('../../assets/reference/haplochromis-aeneocolor.jpg'), ratio: 500/245,
    title: "Haplochromis_aeneocolor.jpg", author: "YFRag",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hasemania nana': {
    image: require('../../assets/reference/hasemania-nana.jpg'), ratio: 500/327,
    title: "Kobbertetra_Hasemania_nana.jpg", author: "Malene Thyssen (User Malene )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Hemigrammus erythrozonus': {
    image: require('../../assets/reference/hemigrammus-erythrozonus.jpg'), ratio: 330/220,
    title: "Tetra_Glowlight_cropped.jpg", author: "Tetra_Glowlight.jpg : gonzalovalenzuela derivative work: Kyknos ( talk )",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hemirhamphodon pogonognathus': {
    image: require('../../assets/reference/hemirhamphodon-pogonognathus.jpg'), ratio: 500/250,
    title: "Hemirhamphodon_pogonognathus02.jpg", author: "Neale Monks at the English-language Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Herotilapia multispinosa': {
    image: require('../../assets/reference/herotilapia-multispinosa.jpg'), ratio: 500/335,
    title: "Herotilapia_multispinosa.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heteractis malu': {
    image: require('../../assets/reference/heteractis-malu.jpg'), ratio: 330/220,
    title: "Heteractis_malu.JPG", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Heterandria formosa': {
    image: require('../../assets/reference/heterandria-formosa.jpg'), ratio: 500/333,
    title: "Dwarf_Livebearer_or_Least_Killifish_(Heterandria_formosa).jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Holacanthus bermudensis': {
    image: require('../../assets/reference/holacanthus-bermudensis.jpg'), ratio: 330/247,
    title: "Bermuda_blue_angelfish.jpg", author: "User:Aquafanatic",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hyphessobrycon amandae': {
    image: require('../../assets/reference/hyphessobrycon-amandae.jpg'), ratio: 330/330,
    title: "AKT_1430bq.jpg", author: "Gordon Axmann",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hyphessobrycon herbertaxelrodi': {
    image: require('../../assets/reference/hyphessobrycon-herbertaxelrodi.jpg'), ratio: 500/312,
    title: "Black_neon_tetra.jpg", author: "Debivort at the English-language Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Hyphessobrycon pulchripinnis': {
    image: require('../../assets/reference/hyphessobrycon-pulchripinnis.jpg'), ratio: 500/333,
    title: "Hyphessobrycon_pulchripinnis.jpg", author: "Waugsberg",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Hyphessobrycon roseus': {
    image: require('../../assets/reference/hyphessobrycon-roseus.jpg'), ratio: 500/292,
    title: "Hyphessobrycon_roseus_32051589.jpg", author: "karsten_s",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Iguanodectes geisleri': {
    image: require('../../assets/reference/iguanodectes-geisleri.jpg'), ratio: 500/282,
    title: "Iguanodectes_geisleri_-_AquaPorteDoree.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Iodotropheus sprengerae': {
    image: require('../../assets/reference/iodotropheus-sprengerae.jpg'), ratio: 500/365,
    title: "Iodotropheus_sprengerae.jpg", author: "Gerard Delany",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Labroides dimidiatus': {
    image: require('../../assets/reference/labroides-dimidiatus.jpg'), ratio: 500/375,
    title: "Bluestreak_Cleaner_Wrasse_(6997583331).jpg", author: "Elias Levy",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ladigesia roloffi': {
    image: require('../../assets/reference/ladigesia-roloffi.jpg'), ratio: 330/186,
    title: "Ladigesia_roloffi_-_AquaPorteDoree_06.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Laimosemion xiphidius': {
    image: require('../../assets/reference/laimosemion-xiphidius.jpg'), ratio: 330/467,
    title: "Laimosemion_xiphidius.jpg", author: "Gustavo Grandjean",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Lamprichthys tanganicanus': {
    image: require('../../assets/reference/lamprichthys-tanganicanus.jpg'), ratio: 330/182,
    title: "Lamprichthys_tanganicanus.JPG", author: "Pass3456",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Lepidosiren paradoxa': {
    image: require('../../assets/reference/lepidosiren-paradoxa.jpg'), ratio: 500/287,
    title: "Lepidosiren_paradoxa_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10042016_1.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Lepisosteus oculatus': {
    image: require('../../assets/reference/lepisosteus-oculatus.jpg'), ratio: 500/333,
    title: "Lepisosteus_oculatus1.jpg", author: "Brian.gratwicke on English Wikipedia",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Leporinus fasciatus': {
    image: require('../../assets/reference/leporinus-fasciatus.jpg'), ratio: 330/247,
    title: "Banded_Leporinus_(Leporinus_fasciatus)_(7124562451).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Limia vittata': {
    image: require('../../assets/reference/limia-vittata.jpg'), ratio: 500/333,
    title: "Limia_vittata.jpg", author: "Cardet co6cs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Luciocephalus pulcher': {
    image: require('../../assets/reference/luciocephalus-pulcher.jpg'), ratio: 500/308,
    title: "Luciocephalus_pulcher_(Gray,_1830).jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Macrodactyla doreensis': {
    image: require('../../assets/reference/macrodactyla-doreensis.jpg'), ratio: 330/247,
    title: "Macrodactyla_doreensis_at_the_Botanická_zahrada_Liberec_(11).jpg", author: "cs:ŠJů",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Macropodus ocellatus': {
    image: require('../../assets/reference/macropodus-ocellatus.jpg'), ratio: 500/331,
    title: "Macropodus_ocellatus_93522058.jpg", author: "Zinogre",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Malpulutta kretseri': {
    image: require('../../assets/reference/malpulutta-kretseri.jpg'), ratio: 500/280,
    title: "Malpulutta_kretseri.jpg", author: "Klaus de Leuw",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Marosatherina ladigesi': {
    image: require('../../assets/reference/marosatherina-ladigesi.jpg'), ratio: 500/255,
    title: "Marosatherina_ladigesi.jpg", author: "Shigella dysenteriae at the English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Maylandia zebra': {
    image: require('../../assets/reference/maylandia-zebra.jpg'), ratio: 500/375,
    title: "Maylandia_zebra_61728832.jpg", author: "Kai Squires",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Megalechis thoracata': {
    image: require('../../assets/reference/megalechis-thoracata.jpg'), ratio: 500/261,
    title: "Megalechis_thoracata.jpg", author: "Chrumps",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Melanochromis auratus': {
    image: require('../../assets/reference/melanochromis-auratus.jpg'), ratio: 330/199,
    title: "Melanochromis_auratus_(female).jpg", author: "Vlad Butsky from San Jose, CA, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Melanotaenia australis': {
    image: require('../../assets/reference/melanotaenia-australis.jpg'), ratio: 500/375,
    title: "300_Melanotaenia_australis_Western_rainbowfish_Mitchell_River_NP_VIII-2013.jpg", author: "Aussie Oc at English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Melanotaenia parkinsoni': {
    image: require('../../assets/reference/melanotaenia-parkinsoni.jpg'), ratio: 500/334,
    title: "Melanotaenia_parkinsoni_2.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Melanotaenia parva': {
    image: require('../../assets/reference/melanotaenia-parva.jpg'), ratio: 500/333,
    title: "Melanotaenia_parva_male.jpg", author: "Dirk Godlinski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Melichthys niger': {
    image: require('../../assets/reference/melichthys-niger.jpg'), ratio: 330/229,
    title: "Melichthys_niger_on_Kona.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Mesonauta festivus': {
    image: require('../../assets/reference/mesonauta-festivus.jpg'), ratio: 330/243,
    title: "Mesonauta_festivus.jpg", author: "Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Metynnis argenteus': {
    image: require('../../assets/reference/metynnis-argenteus.jpg'), ratio: 500/333,
    title: "Silver_Dollar_Metynnis_argenteus.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Metynnis hypsauchen': {
    image: require('../../assets/reference/metynnis-hypsauchen.jpg'), ratio: 330/220,
    title: "Metynnis_hypsauchen_small.jpg", author: "Sesamehoneytart",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Metynnis lippincottianus': {
    image: require('../../assets/reference/metynnis-lippincottianus.jpg'), ratio: 500/333,
    title: "Metynnis_lippincottianus_-_Spotted_Silver_Dollar.jpg", author: "Sortius",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Microctenopoma ansorgii': {
    image: require('../../assets/reference/microctenopoma-ansorgii.jpg'), ratio: 500/270,
    title: "Microctenopoma_ansorgii_1.jpg", author: "Juan Carlos Palau Díaz",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Microdevario kubotai': {
    image: require('../../assets/reference/microdevario-kubotai.jpg'), ratio: 500/259,
    title: "Microdevario_kubotai-hires.jpg", author: "BottomDog",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Moenkhausia pittieri': {
    image: require('../../assets/reference/moenkhausia-pittieri.jpg'), ratio: 330/220,
    title: "Brillantsalmler.jpg", author: "User:A,Ocram",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Monocirrhus polyacanthus': {
    image: require('../../assets/reference/monocirrhus-polyacanthus.jpg'), ratio: 500/375,
    title: "Monocirrhus_polyacanthus.jpg", author: "Daiju Azuma",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Montipora capricornis': {
    image: require('../../assets/reference/montipora-capricornis.jpg'), ratio: 500/333,
    title: "Leaf_plate_montipora.gk.jpg", author: "Grendelkhan",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Nannacara anomala': {
    image: require('../../assets/reference/nannacara-anomala.jpg'), ratio: 500/374,
    title: "Nannacara_anomala,_male1.jpg", author: "Borkowski.robert",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Nannostomus eques': {
    image: require('../../assets/reference/nannostomus-eques.jpg'), ratio: 330/236,
    title: "Nannostomus_eques.jpg", author: "Cinh",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Nannostomus marginatus': {
    image: require('../../assets/reference/nannostomus-marginatus.jpg'), ratio: 330/183,
    title: "Nannostomus_marginatus,_adultes_Männchen.jpg", author: "D.W.",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Nannostomus nigrotaeniatus': {
    image: require('../../assets/reference/nannostomus-nigrotaeniatus.jpg'), ratio: 330/186,
    title: "Nannostomus_nigrotaeniatus_-_AquariumPorteDoree_02.jpg", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Naso unicornis': {
    image: require('../../assets/reference/naso-unicornis.jpg'), ratio: 500/229,
    title: "Nasounicornis-Blauklingen.jpg", author: "Photo taken by User BS Thurner Hof",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Nemateleotris decora': {
    image: require('../../assets/reference/nemateleotris-decora.jpg'), ratio: 500/500,
    title: "Nemateleotris_decora.jpg", author: "TANAKA Juuyoh",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neoceratodus forsteri': {
    image: require('../../assets/reference/neoceratodus-forsteri.jpg'), ratio: 500/187,
    title: "Neoceratodus_forsteri_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10042016_1.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Neolamprologus leleupi': {
    image: require('../../assets/reference/neolamprologus-leleupi.jpg'), ratio: 500/262,
    title: "Neolamprologus_leleupi_2.jpg", author: "Dr. David Midgley",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Neolamprologus multifasciatus': {
    image: require('../../assets/reference/neolamprologus-multifasciatus.jpg'), ratio: 500/332,
    title: "Neolamprologus_multifasciatus_2.jpg", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Neolamprologus tretocephalus': {
    image: require('../../assets/reference/neolamprologus-tretocephalus.jpg'), ratio: 500/400,
    title: "Neolamprologus_tretocephalus.jpg", author: "Chrumps",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Nimbochromis fuscotaeniatus': {
    image: require('../../assets/reference/nimbochromis-fuscotaeniatus.jpg'), ratio: 330/248,
    title: "Nimbochromis_Fuscotaeniatus_male.jpg", author: "Ed Schipul",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Nomorhamphus liemi': {
    image: require('../../assets/reference/nomorhamphus-liemi.jpg'), ratio: 500/375,
    title: "Nomorhamphus_liemi_liemi_(Wroclaw_zoo)-2.JPG", author: "Guérin Nicolas ( messages )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Nothobranchius palmqvisti': {
    image: require('../../assets/reference/nothobranchius-palmqvisti.jpg'), ratio: 500/263,
    title: "Nothobranchius_palmqvisti.jpg", author: "Andrewbogott",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Oryzias woworae': {
    image: require('../../assets/reference/oryzias-woworae.jpg'), ratio: 500/329,
    title: "Oryzias_woworae.jpg", author: "The Last 99",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Osteoglossum bicirrhosum': {
    image: require('../../assets/reference/osteoglossum-bicirrhosum.jpg'), ratio: 500/310,
    title: "Osteoglossum_bicirrhosum.JPG", author: "User:Qwertzy2",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Otocinclus macrospilus': {
    image: require('../../assets/reference/otocinclus-macrospilus.jpg'), ratio: 500/226,
    title: "Otocinclus_macrospilus_2.jpg", author: "Rainer Schmitt, 2004",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Oxydoras niger': {
    image: require('../../assets/reference/oxydoras-niger.jpg'), ratio: 500/333,
    title: "Oxydoras_niger_-_Porte_doree_-_0178.jpg", author: "Cangadoba",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pachypanchax omalonotus': {
    image: require('../../assets/reference/pachypanchax-omalonotus.jpg'), ratio: 500/332,
    title: "Pachypanchax_omalonotus_01.jpg", author: "Tino Strauss",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Pachypanchax playfairii': {
    image: require('../../assets/reference/pachypanchax-playfairii.jpg'), ratio: 500/330,
    title: "Pachypanchax_playfairii_SEY_05,_La_Digue.jpg", author: "KillisBS",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pangasianodon hypophthalmus': {
    image: require('../../assets/reference/pangasianodon-hypophthalmus.jpg'), ratio: 500/273,
    title: "Aquarium_tropical_de_Pierrefitte-Nestalas_03082018_Pangasianodon_hypophthalmus_2.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Pangasius sanitwongsei': {
    image: require('../../assets/reference/pangasius-sanitwongsei.jpg'), ratio: 330/248,
    title: "Pangasiidae_-_Pangasius_sanitwongsei.jpg", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pangio oblonga': {
    image: require('../../assets/reference/pangio-oblonga.jpg'), ratio: 500/361,
    title: "Pangio_oblonga_acquarium.jpg", author: "Marrabbio2",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pantodon buchholzi': {
    image: require('../../assets/reference/pantodon-buchholzi.jpg'), ratio: 500/342,
    title: "Pantodon_buchholzi.jpg", author: "Toniher",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Parachanna obscura': {
    image: require('../../assets/reference/parachanna-obscura.jpg'), ratio: 500/282,
    title: "Parachanna_obscura_-_Aqua_Porte_Dorée_11.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Paracheilinus carpenteri': {
    image: require('../../assets/reference/paracheilinus-carpenteri.jpg'), ratio: 330/324,
    title: "Paracheilinus_carpenteri.jpg", author: "Gdiggers",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Paracheirodon simulans': {
    image: require('../../assets/reference/paracheirodon-simulans.jpg'), ratio: 500/371,
    title: "Paracheirodon_simulans.jpg", author: "Sascha Biedermann",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Parachromis dovii': {
    image: require('../../assets/reference/parachromis-dovii.jpg'), ratio: 330/220,
    title: "Parachromis_dovii_guapote.JPG", author: "Sesamehoneytart",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Parachromis friedrichsthalii': {
    image: require('../../assets/reference/parachromis-friedrichsthalii.jpg'), ratio: 500/342,
    title: "Yellowjacket_Cichlids_(Parachromis_friedrichsthalii)_-_Carwash_Cenote_QR.jpg", author: "Bernard DUPONT",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Paretroplus menarambo': {
    image: require('../../assets/reference/paretroplus-menarambo.jpg'), ratio: 500/376,
    title: "Cichlidae_-_Paretroplus_menarambo.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Parupeneus barberinus': {
    image: require('../../assets/reference/parupeneus-barberinus.jpg'), ratio: 500/375,
    title: "Parupeneus_barberinus.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Pelvicachromis pulcher': {
    image: require('../../assets/reference/pelvicachromis-pulcher.jpg'), ratio: 500/331,
    title: "Pelvicachromis_pulcher_(male)_02.jpg", author: "Tino Strauss",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Pelvicachromis taeniatus': {
    image: require('../../assets/reference/pelvicachromis-taeniatus.jpg'), ratio: 500/257,
    title: "Pelvicachromis_taeniatus.JPG", author: "Neale Monks at the English-language Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Petenia splendida': {
    image: require('../../assets/reference/petenia-splendida.jpg'), ratio: 500/376,
    title: "Cichlidae_-_Petenia_splendida_.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pethia gelius': {
    image: require('../../assets/reference/pethia-gelius.jpg'), ratio: 500/333,
    title: "Pethia_gelius_hi_res.jpg", author: "Beta Mahatvaraj",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pethia padamya': {
    image: require('../../assets/reference/pethia-padamya.jpg'), ratio: 500/282,
    title: "Pethia_padamya_-_male_-_AquaPorteDoree_01.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Petitella georgiae': {
    image: require('../../assets/reference/petitella-georgiae.jpg'), ratio: 330/181,
    title: "Petitella_georgiae_(132146543).jpg", author: "NasserHalaweh",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phallichthys tico': {
    image: require('../../assets/reference/phallichthys-tico.jpg'), ratio: 500/333,
    title: "Phallichthys_tico_(1).jpg", author: "Livebearerguy",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phenacogrammus interruptus': {
    image: require('../../assets/reference/phenacogrammus-interruptus.jpg'), ratio: 500/266,
    title: "Phenacogrammus_interruptus_(aka).jpg", author: "André Karwath aka Aka",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Pimelodus pictus': {
    image: require('../../assets/reference/pimelodus-pictus.jpg'), ratio: 500/375,
    title: "Pimelodus_pictus.jpg", author: "Claire H.",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Plectorhinchus chaetodonoides': {
    image: require('../../assets/reference/plectorhinchus-chaetodonoides.jpg'), ratio: 500/375,
    title: "Plectorhinchus_chaetodonoides.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Plectorhinchus lineatus': {
    image: require('../../assets/reference/plectorhinchus-lineatus.jpg'), ratio: 500/359,
    title: "Plectorhinchus_lineatus.jpg", author: "Richard Ling",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Poecilia latipinna': {
    image: require('../../assets/reference/poecilia-latipinna.jpg'), ratio: 500/277,
    title: "Poecilia_latipinna_170400954.jpg", author: "Tia Offner",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Poecilia velifera': {
    image: require('../../assets/reference/poecilia-velifera.jpg'), ratio: 500/375,
    title: "Poecilia_velifera_46761207.jpg", author: "Christine Loew",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Polypterus delhezi': {
    image: require('../../assets/reference/polypterus-delhezi.jpg'), ratio: 500/375,
    title: "Polypterus_delhezi_2.jpg", author: "ばぶじ～",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Polypterus endlicherii': {
    image: require('../../assets/reference/polypterus-endlicherii.jpg'), ratio: 500/221,
    title: "Polypterus_endlicherii.jpg", author: "opencage",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Polypterus ornatipinnis': {
    image: require('../../assets/reference/polypterus-ornatipinnis.jpg'), ratio: 500/375,
    title: "Polypteridae_Polypterus_ornatipinnis_2.jpg", author: "NasserHalaweh",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Polypterus senegalus': {
    image: require('../../assets/reference/polypterus-senegalus.jpg'), ratio: 500/494,
    title: "Polypterus_senegalus_senegalus_headstand.jpg", author: "uploaded by en:User:Zhyla",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Pomacentrus amboinensis': {
    image: require('../../assets/reference/pomacentrus-amboinensis.jpg'), ratio: 500/263,
    title: "Pomacentrus_amboinensis.jpg", author: "Gagliano",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Premnas biaculeatus': {
    image: require('../../assets/reference/premnas-biaculeatus.jpg'), ratio: 330/236,
    title: "Premnas_biaculeatus_juvenile.jpg", author: "Jenny (JennyHuang) from Taipei",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pristella maxillaris': {
    image: require('../../assets/reference/pristella-maxillaris.jpg'), ratio: 330/194,
    title: "Pristella_tetra1.jpg", author: "Debivort at the English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Probarbus jullieni': {
    image: require('../../assets/reference/probarbus-jullieni.jpg'), ratio: 500/304,
    title: "Probarbus_jullieni.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Protomelas fenestratus': {
    image: require('../../assets/reference/protomelas-fenestratus.jpg'), ratio: 330/220,
    title: "Protomelas_fenestratus.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Protoreaster linckii': {
    image: require('../../assets/reference/protoreaster-linckii.jpg'), ratio: 500/500,
    title: "Estrella_de_mar_de_espinas_rojas_(Protoreaster_linckii),_Zanzíbar,_Tanzania,_2024-06-01,_DD_06.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudanthias bartlettorum': {
    image: require('../../assets/reference/pseudanthias-bartlettorum.jpg'), ratio: 330/220,
    title: "Bartlett's_anthias_Pseudanthias_bartlettorum.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pseudomugil furcatus': {
    image: require('../../assets/reference/pseudomugil-furcatus.jpg'), ratio: 500/333,
    title: "Pseudomugil_furcatus_m_Aquarium_DG.jpg", author: "Dirk Godlinski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pseudosphromenus dayi': {
    image: require('../../assets/reference/pseudosphromenus-dayi.jpg'), ratio: 500/310,
    title: "Pseudosphromenus_dayi_hi_res.jpg", author: "Beta Mahatvaraj",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pterapogon kauderni': {
    image: require('../../assets/reference/pterapogon-kauderni.jpg'), ratio: 330/370,
    title: "Banggai_Cardinalfish_Schoal_Cropped.jpg", author: "Chika Watanabe from Los Altos, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pterophyllum scalare': {
    image: require('../../assets/reference/pterophyllum-scalare.jpg'), ratio: 330/247,
    title: "Freshwater_angelfish_biodome.jpg", author: "mendel",
    license: 'CC BY-SA 1.0', terms: 'https://creativecommons.org/licenses/by-sa/1.0',
  },
  'Pygoplites diacanthus': {
    image: require('../../assets/reference/pygoplites-diacanthus.jpg'), ratio: 330/234,
    title: "1_Pygoplites_diacanthus.jpg", author: "Rainer Kretzberg",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Rasbora cephalotaenia': {
    image: require('../../assets/reference/rasbora-cephalotaenia.jpg'), ratio: 500/375,
    title: "Rasbora_cephalotaenia_154143217.jpg", author: "CheongWeei Gan",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Rasbora einthovenii': {
    image: require('../../assets/reference/rasbora-einthovenii.jpg'), ratio: 500/333,
    title: "Rasbora_einthovenii.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Rasbora trilineata': {
    image: require('../../assets/reference/rasbora-trilineata.jpg'), ratio: 500/333,
    title: "Rasbora_trilineata.jpg", author: "I, Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Rhinecanthus rectangulus': {
    image: require('../../assets/reference/rhinecanthus-rectangulus.jpg'), ratio: 500/325,
    title: "Reef_Triggerfish_1.JPG", author: "Qyd ( talk · contribs )",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Rhynchocinetes durbanensis': {
    image: require('../../assets/reference/rhynchocinetes-durbanensis.jpg'), ratio: 330/220,
    title: "Rhynchocinetes_durbanensis.JPG", author: "Jens Petersen",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Schistura balteata': {
    image: require('../../assets/reference/schistura-balteata.jpg'), ratio: 500/180,
    title: "Schistura_balteata.jpg", author: "Gerhard Ott",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Scleropages formosus': {
    image: require('../../assets/reference/scleropages-formosus.jpg'), ratio: 500/297,
    title: "Scleropages_formosus_Prague_2012_1.jpg", author: "Karelj",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Scleropages leichardti': {
    image: require('../../assets/reference/scleropages-leichardti.jpg'), ratio: 500/375,
    title: "Scleropages_leichardti1.JPG", author: "Viktor Kravtchenko",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Serranus scriba': {
    image: require('../../assets/reference/serranus-scriba.jpg'), ratio: 330/152,
    title: "Serranus_scriba_by_Line1.jpg", author: "Liné1",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Siganus vulpinus': {
    image: require('../../assets/reference/siganus-vulpinus.jpg'), ratio: 330/232,
    title: "Siganus_vulpinus_1_edit.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Signigobius biocellatus': {
    image: require('../../assets/reference/signigobius-biocellatus.jpg'), ratio: 500/365,
    title: "Signigobius_biocellatus.jpg", author: "Chika Watanabe from Los Altos, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Stiphodon ornatus': {
    image: require('../../assets/reference/stiphodon-ornatus.jpg'), ratio: 500/333,
    title: "Stiphodon_ornatus.jpg", author: "Laurent Pasteur",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Stonogobiops nematodes': {
    image: require('../../assets/reference/stonogobiops-nematodes.jpg'), ratio: 500/343,
    title: "Black-ray_goby.jpg", author: "Sammydee at the English-language Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Synodontis brichardi': {
    image: require('../../assets/reference/synodontis-brichardi.jpg'), ratio: 330/187,
    title: "Synodontis_brichardi.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Synodontis njassae': {
    image: require('../../assets/reference/synodontis-njassae.jpg'), ratio: 330/143,
    title: "Synodontis_njassae_01_ssj_20050321.jpg", author: "Paweł Cieśla Staszek_Szybki_Jest",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Synodontis petricola': {
    image: require('../../assets/reference/synodontis-petricola.jpg'), ratio: 500/324,
    title: "Synodontis_petricola.jpg", author: "de:user:Nerezza",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Synodontis schoutedeni': {
    image: require('../../assets/reference/synodontis-schoutedeni.jpg'), ratio: 500/375,
    title: "Synodontis_schoutedeni_David,_1936_3044607443.jpg", author: "iNaturalist.org (John P. Friel Ph.D.) (John P. Friel Ph.D.)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Tateurndina ocellicauda': {
    image: require('../../assets/reference/tateurndina-ocellicauda.jpg'), ratio: 500/333,
    title: "Tateurndina_ocellicauda_male_DG.jpg", author: "Dirk Godlinski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Toxotes chatareus': {
    image: require('../../assets/reference/toxotes-chatareus.jpg'), ratio: 500/332,
    title: "Toxotes_chatareus_3zz.jpg", author: "Photo by David J. Stang",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Toxotes jaculatrix': {
    image: require('../../assets/reference/toxotes-jaculatrix.jpg'), ratio: 500/310,
    title: "Toxotes_jaculatrix_Porte_dorée.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Trachyphyllia geoffroyi': {
    image: require('../../assets/reference/trachyphyllia-geoffroyi.jpg'), ratio: 330/226,
    title: "Trachyphyllia_geoffroyi.jpg", author: "RevolverOcelot",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Trichogaster chuna': {
    image: require('../../assets/reference/trichogaster-chuna.jpg'), ratio: 330/247,
    title: "Colisasota_male.jpg", author: "Antoondommerholt at Dutch Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Trichopsis pumila': {
    image: require('../../assets/reference/trichopsis-pumila.jpg'), ratio: 500/400,
    title: "Trichopsis_pumila.jpg", author: "Zikamoi",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Trichopsis vittata': {
    image: require('../../assets/reference/trichopsis-vittata.jpg'), ratio: 500/378,
    title: "Trichopsis_vittata_LCK_8707.JPG", author: "Grimfilth",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Tridacna gigas': {
    image: require('../../assets/reference/tridacna-gigas.jpg'), ratio: 330/254,
    title: "Tridacna_gigas_by_Ewa_Barska.jpg", author: "Ewa Barska",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Tridacna squamosa': {
    image: require('../../assets/reference/tridacna-squamosa.jpg'), ratio: 330/440,
    title: "Tridacna_squamosa_(Giant_clam)_brown_and_blue.jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Trigonostigma espei': {
    image: require('../../assets/reference/trigonostigma-espei.jpg'), ratio: 500/375,
    title: "Trigonostigma_espei_2023.jpg", author: "AverageWalrus",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Trigonostigma heteromorpha': {
    image: require('../../assets/reference/trigonostigma-heteromorpha.jpg'), ratio: 500/500,
    title: "Trigonostigma_heteromorpha1.jpg", author: "Stefan Maurer",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Tropheus duboisi': {
    image: require('../../assets/reference/tropheus-duboisi.jpg'), ratio: 500/340,
    title: "Tropheus_duboisi.jpg", author: "Originally uploaded by MidgleyDJ (Transferred by Cloudbound )",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Tropheus polli': {
    image: require('../../assets/reference/tropheus-polli.jpg'), ratio: 500/332,
    title: "Tropheus_polli.jpg", author: "Jtanganyika (?)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Valenciennea strigata': {
    image: require('../../assets/reference/valenciennea-strigata.jpg'), ratio: 500/343,
    title: "Valenciennea_strigata.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Variabilichromis moorii': {
    image: require('../../assets/reference/variabilichromis-moorii.jpg'), ratio: 500/395,
    title: "Variabilichromis_moorii_en_aquarium..jpg", author: "JBenoit",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Vieja maculicauda': {
    image: require('../../assets/reference/vieja-maculicauda.jpg'), ratio: 330/219,
    title: "Vieja_maculicauda.jpg", author: "Doronenko",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Xenomystus nigri': {
    image: require('../../assets/reference/xenomystus-nigri.jpg'), ratio: 500/281,
    title: "Xenomystus_nigri_1.JPG", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Xenotilapia flavipinnis': {
    image: require('../../assets/reference/xenotilapia-flavipinnis.jpg'), ratio: 500/334,
    title: "Xenotilapia_flavipinnis_by_DaijuAzuma.jpg", author: "Daiju Azuma",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Xiphophorus maculatus': {
    image: require('../../assets/reference/xiphophorus-maculatus.jpg'), ratio: 500/333,
    title: "Xiphophorus_maculatus.jpg", author: "vxixiv",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Xiphophorus montezumae': {
    image: require('../../assets/reference/xiphophorus-montezumae.jpg'), ratio: 500/282,
    title: "Xiphophorus_montezumae_-_AquaPorteDoree_07.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
};
