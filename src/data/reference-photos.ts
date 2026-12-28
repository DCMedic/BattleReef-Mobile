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
};
