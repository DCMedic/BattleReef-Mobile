import type { ImageSourcePropType } from 'react-native';

type Credit = {
  image: ImageSourcePropType;
  author: string;
  title: string;
  license: string;
  terms: string;
  ratio: number;
  specimen?: boolean;
};

// Existing Commons thumbnails. No modifications to the photographs.
export const photos: Partial<Record<string, Credit>> = {
  'Argolebias nigripinnis': {
    image: require('../../assets/reference/argolebias-nigripinnis-ed13.jpg'), ratio: 500/225,
    title: "https://www.inaturalist.org/photos/323683382", author: "Ivan Grela",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Leiarius marmoratus': {
    image: require('../../assets/reference/leiarius-marmoratus-ed13.jpg'), ratio: 500/291,
    title: "https://www.inaturalist.org/photos/671998758", author: "Wairambar Rainforest",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Hoplisoma leucomelas': {
    image: require('../../assets/reference/hoplisoma-leucomelas-ed13.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/726562616", author: "Pablo Silva",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cryptocentrus pavoninoides': {
    image: require('../../assets/reference/cryptocentrus-pavoninoides-ed13.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/771851111", author: "Schrodiskitten",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Neolamprologus brevis': {
    image: require('../../assets/reference/neolamprologus-brevis-ed13.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/777681576", author: "Zach Johnson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Megalodoras uranoscopus': {
    image: require('../../assets/reference/megalodoras-uranoscopus-ed13.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/13309056", author: "allan7",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Alveopora ocellata': {
    image: require('../../assets/reference/alveopora-ocellata-ed13.jpg'), ratio: 640/427,
    title: "https://www.gbif.org/occurrence/1320402342", author: "Smithsonian Institution, NMNH, Invertebrate Zoology (Andrew Baird)",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Aponogeton longiplumulosus': {
    image: require('../../assets/reference/aponogeton-longiplumulosus-ed13.jpg'), ratio: 1082/1920,
    title: "https://www.gbif.org/occurrence/2513507287", author: "Naturalis Biodiversity Center",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Cryptocoryne undulata': {
    image: require('../../assets/reference/cryptocoryne-undulata-ed13.jpg'), ratio: 1083/1920,
    title: "https://www.gbif.org/occurrence/2513714832", author: "Naturalis Biodiversity Center",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Aponogeton boivinianus': {
    image: require('../../assets/reference/aponogeton-boivinianus-ed13.jpg'), ratio: 1232/1920,
    title: "https://www.gbif.org/occurrence/2515845556", author: "Naturalis Biodiversity Center",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Cryptocoryne nurii': {
    image: require('../../assets/reference/cryptocoryne-nurii-ed13.jpg'), ratio: 1535/2000,
    title: "https://www.gbif.org/occurrence/2592239088", author: "Smithsonian Institution, NMNH, Botany (Conveyor Belt)",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Cryptocoryne affinis': {
    image: require('../../assets/reference/cryptocoryne-affinis-ed13.jpg'), ratio: 1533/2000,
    title: "https://www.gbif.org/occurrence/2592315420", author: "Smithsonian Institution, NMNH, Botany (Conveyor Belt)",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Anubias gracilis': {
    image: require('../../assets/reference/anubias-gracilis-ed13.jpg'), ratio: 1172/1920,
    title: "https://www.gbif.org/occurrence/3771098365", author: "Naturalis Biodiversity Center",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  'Aponogeton ulvaceus': {
    image: require('../../assets/reference/aponogeton-ulvaceus-ed13.jpg'), ratio: 1513/2000,
    title: "https://www.gbif.org/occurrence/6341268321", author: "Smithsonian Institution, NMNH, Botany (Ingrid P. Lin)",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/', specimen: true,
  },
  "Lysimachia nummularia 'Aurea'": {
    image: require('../../assets/reference/lysimachia-nummularia-aurea-g.jpg'), ratio: 600/800,
    title: "Lysimachia_nummularia_Aurea_submers.jpg", author: "AquariaNR",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Acanthophyllia deshayesiana': {
    image: require('../../assets/reference/acanthophyllia-deshayesiana-g.jpg'), ratio: 500/360,
    title: "Acanthophyllia_deshayesiana.jpg", author: "Oceanamazon",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Anubias barteri var. glabra': {
    image: require('../../assets/reference/anubias-barteri-var-glabra-g.jpg'), ratio: 500/750,
    title: "Anubias_barteri_var._glabra-Jardin_botanique_de_Berlin_(2).jpg", author: "Ji-Elle",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Anubias barteri var. nana': {
    image: require('../../assets/reference/anubias-barteri-var-nana-g.jpg'), ratio: 500/321,
    title: "Anubias_barteri_var._nana.jpg", author: "Abhik.Mazumdar.73",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Benthochromis tricoti': {
    image: require('../../assets/reference/benthochromis-tricoti-g.jpg'), ratio: 640/389,
    title: "Benthochromis_tricoti.jpg", author: "Dr. David Midgley (MidgleyDJ)",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5/',
  },
  'Cryptocoryne parva': {
    image: require('../../assets/reference/cryptocoryne-parva-g.jpg'), ratio: 1200/900,
    title: "https://aquariumplantdb.com/photos/16/", author: "Fiala06",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cryptocoryne usteriana': {
    image: require('../../assets/reference/cryptocoryne-usteriana-g.jpg'), ratio: 500/376,
    title: "https://www.inaturalist.org/photos/255933719", author: "Creepy Crawlies",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Ectodus descampsii': {
    image: require('../../assets/reference/ectodus-descampsii-g.jpg'), ratio: 300/391,
    title: "Ectodus_descampsii.jpg", author: "Dr. David Midgley (MidgleyDJ)",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5/',
  },
  'Hoplisoma sterbai': {
    image: require('../../assets/reference/hoplisoma-sterbai-g.jpg'), ratio: 800/570,
    title: "Corydoras_sterbai.jpg", author: "Susanne Möller-Neukäter",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5/',
  },
  'Hydrolycus scomberoides': {
    image: require('../../assets/reference/hydrolycus-scomberoides-g.jpg'), ratio: 1000/1000,
    title: "Hydrolycus_scomberoides_by_OpenCage.jpg", author: "OpenCage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5/',
  },
  'Lilaeopsis novae-zelandiae': {
    image: require('../../assets/reference/lilaeopsis-novae-zelandiae-g.jpg'), ratio: 500/375,
    title: "Lilaeopsis_novae-zelandiae_2019-04-28_05.jpg", author: "Agnieszka Kwiecień, Nova",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Osteogaster aenea': {
    image: require('../../assets/reference/osteogaster-aenea-g.jpg'), ratio: 500/345,
    title: "https://www.inaturalist.org/photos/347207428", author: "Douglas Lopes",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Parapegasus natans': {
    image: require('../../assets/reference/parapegasus-natans-g.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/109141351", author: "Franca Wermuth",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Symphysodon aequifasciatus': {
    image: require('../../assets/reference/symphysodon-aequifasciatus-g.jpg'), ratio: 1023/668,
    title: "https://www.flickr.com/photos/19731486@N07/6181916893", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'Trichopodus trichopterus': {
    image: require('../../assets/reference/trichopodus-trichopterus-g.jpg'), ratio: 500/334,
    title: "Trichopodus_trichopterus_A.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Vesicularia ferriei': {
    image: require('../../assets/reference/vesicularia-ferriei-g.jpg'), ratio: 1036/777,
    title: "https://aquariumplantdb.com/photos/11/", author: "Fiala06",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Acanthicus adonis': {
    image: require('../../assets/reference/acanthicus-adonis-f.jpg'), ratio: 500/375,
    title: "Acanthicus_adonis1.jpg", author: "Emőke Dénes",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acipenser ruthenus': {
    image: require('../../assets/reference/acipenser-ruthenus-f.jpg'), ratio: 500/211,
    title: "Acipenser_ruthenus_-_Sterlet.jpg", author: "5snake5",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Acropora efflorescens': {
    image: require('../../assets/reference/acropora-efflorescens-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/614892073", author: "Jay Brasher",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Acropora formosa': {
    image: require('../../assets/reference/acropora-formosa-f.jpg'), ratio: 500/359,
    title: "Acropora_muricata.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora nobilis': {
    image: require('../../assets/reference/acropora-nobilis-f.jpg'), ratio: 500/375,
    title: "Acropora_robusta_Macro_Maldives.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora paniculata': {
    image: require('../../assets/reference/acropora-paniculata-f.jpg'), ratio: 500/375,
    title: "Acropora_paniculata,_Mer.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora plana': {
    image: require('../../assets/reference/acropora-plana-f.jpg'), ratio: 500/333,
    title: "Coral_(Acropora_tenuis),_Anilao,_Filipinas,_2023-08-21,_DD_04.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Actinia prasina': {
    image: require('../../assets/reference/actinia-prasina-f.jpg'), ratio: 480/640,
    title: "https://www.gbif.org/occurrence/6360113431", author: "Eabha Hughes",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Alpheus soror': {
    image: require('../../assets/reference/alpheus-soror-f.jpg'), ratio: 500/333,
    title: "Alpheus_soror_2.JPG", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Apteronotus albifrons': {
    image: require('../../assets/reference/apteronotus-albifrons-f.jpg'), ratio: 500/324,
    title: "Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016_1.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Astraea phoebia': {
    image: require('../../assets/reference/astraea-phoebia-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/111705877", author: "Austin Smith",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Astraea tecta': {
    image: require('../../assets/reference/astraea-tecta-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/259602903", author: "Diogo Luiz",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Betta splendens': {
    image: require('../../assets/reference/betta-splendens-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/732172355", author: "Marcello Mastroianni Albuquerque Araújo",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Calophysus macropterus': {
    image: require('../../assets/reference/calophysus-macropterus-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/9437742", author: "bewambay",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Carnegiella strigata': {
    image: require('../../assets/reference/carnegiella-strigata-f.jpg'), ratio: 500/211,
    title: "Carnegiella_strigata_lateral_view.jpg", author: "SOK, Sven Kullander",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Caulastrea curvata': {
    image: require('../../assets/reference/caulastrea-curvata-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/558380157", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Caulastrea echinulata': {
    image: require('../../assets/reference/caulastrea-echinulata-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/16303690", author: "Ryan McMinds",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Caulastrea furcata': {
    image: require('../../assets/reference/caulastrea-furcata-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/598158185", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Centropyge ferrugata': {
    image: require('../../assets/reference/centropyge-ferrugata-f.jpg'), ratio: 320/240,
    title: "Centropyge_ferrugata.jpg", author: "Izuzuki diver",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Cerithium egenum': {
    image: require('../../assets/reference/cerithium-egenum-f.jpg'), ratio: 500/889,
    title: "Cerithium_egenum_-_Thomas_Irvine_-_515505766.jpeg", author: "Thomas Irvine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cerithium lutosum': {
    image: require('../../assets/reference/cerithium-lutosum-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/246291932", author: "Jacob Malcom",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Cerithium nodulosum': {
    image: require('../../assets/reference/cerithium-nodulosum-f.jpg'), ratio: 500/380,
    title: "Cerithium_nodulosum_-_2.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chalceus macrolepidotus': {
    image: require('../../assets/reference/chalceus-macrolepidotus-f.jpg'), ratio: 500/500,
    title: "Chalceus_macrolepidotus.jpg", author: "opencage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Chindongo saulosi': {
    image: require('../../assets/reference/chindongo-saulosi-f.jpg'), ratio: 500/353,
    title: "Pseudotropheus_saulosi.jpg", author: "Gerard Delany",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Chromis acares': {
    image: require('../../assets/reference/chromis-acares-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/331300367", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Chromis agilis': {
    image: require('../../assets/reference/chromis-agilis-f.jpg'), ratio: 600/400,
    title: "https://www.gbif.org/occurrence/1265259055", author: "John E. Randall",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cinachyra alloclada': {
    image: require('../../assets/reference/cinachyra-alloclada-f.jpg'), ratio: 500/469,
    title: "https://www.inaturalist.org/photos/425253305", author: "Jim",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Cirrhilabrus bathyphilus': {
    image: require('../../assets/reference/cirrhilabrus-bathyphilus-f.jpg'), ratio: 500/332,
    title: "CirrhilabBathyphilHolotype.jpg", author: "Fenton Walsh",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cypraea moneta': {
    image: require('../../assets/reference/cypraea-moneta-f.jpg'), ratio: 500/359,
    title: "Monetaria_moneta_-_2.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Danio rerio': {
    image: require('../../assets/reference/danio-rerio-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/756682887", author: "James-LaFontaine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Devario auropurpureus': {
    image: require('../../assets/reference/devario-auropurpureus-f.jpg'), ratio: 500/172,
    title: "Devario_auropurpureus.jpg", author: "Rupert A. Collins",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Devario pathirana': {
    image: require('../../assets/reference/devario-pathirana-f.jpg'), ratio: 500/250,
    title: "Devario_pathirana.jpg", author: "Rupert A. Collins",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Eviota pellucida': {
    image: require('../../assets/reference/eviota-pellucida-f.jpg'), ratio: 600/406,
    title: "https://www.gbif.org/occurrence/1265260559", author: "John E. Randall",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Gastrodermus elegans': {
    image: require('../../assets/reference/gastrodermus-elegans-f.jpg'), ratio: 500/334,
    title: "Corydoras_elegans.jpg", author: "User:Toniher",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Gastrodermus pygmaeus': {
    image: require('../../assets/reference/gastrodermus-pygmaeus-f.jpg'), ratio: 500/379,
    title: "Corydoras_pygmaeus_carnat_joel_5.jpg", author: "Carnat Joel",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Gnathocharax steindachneri': {
    image: require('../../assets/reference/gnathocharax-steindachneri-f.jpg'), ratio: 500/301,
    title: "Gnathocharax_steindachneri.jpg", author: "Clinton & Charles Robertson",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Gratiola viscidula': {
    image: require('../../assets/reference/gratiola-viscidula-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/298751260", author: "Chuck Wilson",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Hepsetus odoe': {
    image: require('../../assets/reference/hepsetus-odoe-f.jpg'), ratio: 1710/1057,
    title: "https://www.gbif.org/occurrence/1265259229", author: "P.H. Skelton",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Heterocentrotus mammilatus': {
    image: require('../../assets/reference/heterocentrotus-mammilatus-f.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/222395981", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Hoplisoma loxozonum': {
    image: require('../../assets/reference/hoplisoma-loxozonum-f.jpg'), ratio: 500/338,
    title: "Corydoras_loxozonus_1.jpg", author: "Soulkeeper",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hoplisoma melanistium': {
    image: require('../../assets/reference/hoplisoma-melanistium-f.jpg'), ratio: 500/281,
    title: "Corydoras_melanistius_32268928.jpg", author: "karsten_s",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hoplisoma nattereri': {
    image: require('../../assets/reference/hoplisoma-nattereri-f.jpg'), ratio: 500/375,
    title: "Corydoras_nattereri_45975398.jpg", author: "Diogo Luiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hoplisoma trilineatum': {
    image: require('../../assets/reference/hoplisoma-trilineatum-f.jpg'), ratio: 500/333,
    title: "Corydoras_trilineatus,_2010.jpg", author: "Bob Jenkins",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hymenocera elegans': {
    image: require('../../assets/reference/hymenocera-elegans-f.jpg'), ratio: 500/375,
    title: "Hymenocera_picta.jpg", author: "Steve Childs from Lancaster, UK",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hyphessobrycon eques': {
    image: require('../../assets/reference/hyphessobrycon-eques-f.jpg'), ratio: 500/359,
    title: "Hyphessobrycon_eques_347048436.jpg", author: "Douglas Lopes",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Kottelatia brittani': {
    image: require('../../assets/reference/kottelatia-brittani-f.jpg'), ratio: 500/223,
    title: "Kottelatia_brittani.jpg", author: "Rupert A. Collins",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Leptoseris foliosa': {
    image: require('../../assets/reference/leptoseris-foliosa-f.jpg'), ratio: 500/373,
    title: "Leptoseris_foliosa.jpg", author: "Zarinah Waheed, Francesca Benzoni, Sancia E. T. van der Meij, Tullia Isotta Terraneo, Bert W. Hoeksema",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Megalamphodus megalopterus': {
    image: require('../../assets/reference/megalamphodus-megalopterus-f.jpg'), ratio: 330/212,
    title: "Hyphessobrycon_megalopterus_Porte_Doree.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Monetaria annulus': {
    image: require('../../assets/reference/monetaria-annulus-f.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/249040133", author: "Takaaki Hattori",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Nannacara adoketa': {
    image: require('../../assets/reference/nannacara-adoketa-f.jpg'), ratio: 500/336,
    title: "Ivanacara_adoketa_par4932.jpg", author: "Birger A",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ophiolepsis superba': {
    image: require('../../assets/reference/ophiolepsis-superba-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/550869292", author: "Davis Damaledo",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Osteogaster rabauti': {
    image: require('../../assets/reference/osteogaster-rabauti-f.jpg'), ratio: 330/220,
    title: "Corydoras_rabauti.jpg", author: "Jörg Vierke",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Petrolisthes galathinus': {
    image: require('../../assets/reference/petrolisthes-galathinus-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/724353027", author: "Marcello Mastroianni Albuquerque Araújo",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pogostemon helferi': {
    image: require('../../assets/reference/pogostemon-helferi-f.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/299100467", author: "Apichart Songsangchun",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pomacentrus smithi': {
    image: require('../../assets/reference/pomacentrus-smithi-f.jpg'), ratio: 330/475,
    title: "Pomacentrus_smithi1.jpg", author: "Anders Poulsen, Deep Blue (http://www.colours.dk/)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Promantellum vigens': {
    image: require('../../assets/reference/promantellum-vigens-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/107318010", author: "Stephen Thorpe",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pseudanthias pictilis': {
    image: require('../../assets/reference/pseudanthias-pictilis-f.jpg'), ratio: 600/400,
    title: "https://www.gbif.org/occurrence/1265260160", author: "John E. Randall",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pseudanthias pulcherrimus': {
    image: require('../../assets/reference/pseudanthias-pulcherrimus-f.jpg'), ratio: 600/400,
    title: "https://www.gbif.org/occurrence/1265260159", author: "John E. Randall",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pseudomugil gertrudae': {
    image: require('../../assets/reference/pseudomugil-gertrudae-f.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/682650379", author: "Tom Ferguson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pusiostoma mendicaria': {
    image: require('../../assets/reference/pusiostoma-mendicaria-f.jpg'), ratio: 477/500,
    title: "https://www.inaturalist.org/photos/333899814", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Rhinogobius duospilus': {
    image: require('../../assets/reference/rhinogobius-duospilus-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/159792336", author: "Toby Y",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Rhodactis mussoides': {
    image: require('../../assets/reference/rhodactis-mussoides-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/322402112", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Spirodela polyrrhiza': {
    image: require('../../assets/reference/spirodela-polyrrhiza-f.jpg'), ratio: 500/400,
    title: "Greater_Duckweed_(Spirodela_polyrhiza)_-_Kitchener,_Ontario_2026-08-09.jpg", author: "Ryan Hodnett",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Staurogyne repens': {
    image: require('../../assets/reference/staurogyne-repens-f.jpg'), ratio: 500/375,
    title: "S._repens_in_a_tank.jpg", author: "호로조",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Taxiphyllum alternans': {
    image: require('../../assets/reference/taxiphyllum-alternans-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/472757488", author: "James Hardee",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Tectus fenestratus': {
    image: require('../../assets/reference/tectus-fenestratus-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/14216184", author: "Greg III Espera",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Tinca tinca': {
    image: require('../../assets/reference/tinca-tinca-f.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/526728465", author: "Ewout Knoester",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Trachyphyllia radiata': {
    image: require('../../assets/reference/trachyphyllia-radiata-f.jpg'), ratio: 500/334,
    title: "https://www.inaturalist.org/photos/294605396", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Trochus maculatus': {
    image: require('../../assets/reference/trochus-maculatus-f.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/642774097", author: "Saryu Mae 前 朝琉",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Trochus radiatus': {
    image: require('../../assets/reference/trochus-radiatus-f.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/21540945", author: "Shaunak Modi",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Turbo fluctuosa': {
    image: require('../../assets/reference/turbo-fluctuosa-f.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/463685259", author: "Parsa Fard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Acanthemblemaria macrospilus': {
    image: require('../../assets/reference/acanthemblemaria-macrospilus-e.jpg'), ratio: 500/493,
    title: "https://www.inaturalist.org/photos/609451667", author: "Alberto Alcalá",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Acropora intermedia': {
    image: require('../../assets/reference/acropora-intermedia-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/188584770", author: "Emanuele Santarelli",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Alpheus bellulus': {
    image: require('../../assets/reference/alpheus-bellulus-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/73522249", author: "Dan Schofield",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Ammannia crassicaulis': {
    image: require('../../assets/reference/ammannia-crassicaulis-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/60597716", author: "Carlos G Velazco-Macias",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Bacopa australis': {
    image: require('../../assets/reference/bacopa-australis-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/704119756", author: "topeuna",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Carassius auratus': {
    image: require('../../assets/reference/carassius-auratus-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/584165007", author: "zebedeugalinha",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cerithium punctatum': {
    image: require('../../assets/reference/cerithium-punctatum-e.jpg'), ratio: 500/474,
    title: "https://www.inaturalist.org/photos/334286604", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cerithium zebrum': {
    image: require('../../assets/reference/cerithium-zebrum-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/598426795", author: "Cricket Raspet",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Chelmon rostratus': {
    image: require('../../assets/reference/chelmon-rostratus-e.jpg'), ratio: 500/421,
    title: "https://www.inaturalist.org/photos/400115584", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Conomurex luhuanus': {
    image: require('../../assets/reference/conomurex-luhuanus-e.jpg'), ratio: 500/453,
    title: "https://www.inaturalist.org/photos/54770821", author: "Greg Tasney",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Echinodorus cordifolius': {
    image: require('../../assets/reference/echinodorus-cordifolius-e.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/52613195", author: "Melanie Link-Perez",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Eleocharis vivipara': {
    image: require('../../assets/reference/eleocharis-vivipara-e.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/231967234", author: "Samuel A Schmid, PhD, PWS",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Haliotis discus': {
    image: require('../../assets/reference/haliotis-discus-e.jpg'), ratio: 500/281,
    title: "https://www.inaturalist.org/photos/30056756", author: "Kim, Hyun-tae",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Haliotis fulgens': {
    image: require('../../assets/reference/haliotis-fulgens-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/33019502", author: "Michael Bear",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Hoplisoma paleatum': {
    image: require('../../assets/reference/hoplisoma-paleatum-e.jpg'), ratio: 500/373,
    title: "https://www.inaturalist.org/photos/454429281", author: "Valentín Alfano",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Hydrophlox chrosomus': {
    image: require('../../assets/reference/hydrophlox-chrosomus-e.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/487219627", author: "will shepard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Hygrophila angustifolia': {
    image: require('../../assets/reference/hygrophila-angustifolia-e.jpg'), ratio: 370/500,
    title: "https://www.inaturalist.org/photos/352280781", author: "Lachlan Copeland",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Limnobium laevigatum': {
    image: require('../../assets/reference/limnobium-laevigatum-e.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/128126928", author: "Carlos Domínguez-Rodríguez",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Macrognathus tapirus': {
    image: require('../../assets/reference/macrognathus-tapirus-e.jpg'), ratio: 500/201,
    title: "https://www.inaturalist.org/photos/251818400", author: "Zakqary Roy",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Micranthemum callitrichoides': {
    image: require('../../assets/reference/micranthemum-callitrichoides-e.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/628894758", author: "Dayron Breto",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Myriophyllum mattogrossense': {
    image: require('../../assets/reference/myriophyllum-mattogrossense-e.jpg'), ratio: 500/282,
    title: "https://www.inaturalist.org/photos/649645545", author: "Nicola Crockford",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Nemanthias carberryi': {
    image: require('../../assets/reference/nemanthias-carberryi-e.jpg'), ratio: 500/334,
    title: "https://www.inaturalist.org/photos/589257981", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Nephtheis fascicularis': {
    image: require('../../assets/reference/nephtheis-fascicularis-e.jpg'), ratio: 500/484,
    title: "https://www.inaturalist.org/photos/243364786", author: "Jean-Paul Boerekamps",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Ostracion cubicum': {
    image: require('../../assets/reference/ostracion-cubicum-e.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/616407109", author: "Jan Ebr & Ivana Ebrová",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pomacanthus annularis': {
    image: require('../../assets/reference/pomacanthus-annularis-e.jpg'), ratio: 500/328,
    title: "https://www.inaturalist.org/photos/326869137", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pseudanthias luzonensis': {
    image: require('../../assets/reference/pseudanthias-luzonensis-e.jpg'), ratio: 500/293,
    title: "https://www.inaturalist.org/photos/349632127", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Rhodactis inchoata': {
    image: require('../../assets/reference/rhodactis-inchoata-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/356560801", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Stenorhynchus debilis': {
    image: require('../../assets/reference/stenorhynchus-debilis-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/775455088", author: "Tory Bush",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Turbo castanea': {
    image: require('../../assets/reference/turbo-castanea-e.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/476760016", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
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
  'Blyxa japonica': {
    image: require('../../assets/reference/blyxa-japonica-view-1.jpg'), ratio: 500/375,
    title: "Blyxa_japonica_212748649.jpg", author: "何小花",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Asterophysus batrachus': {
    image: require('../../assets/reference/asterophysus-batrachus-view-1.jpg'), ratio: 500/375,
    title: "バトラクスキャット_Asterophysus_batrachus.jpg", author: "Jony Cooper",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Calcinus laevimanus': {
    image: require('../../assets/reference/calcinus-laevimanus-view-1.jpg'), ratio: 500/333,
    title: "2_Calcinus_laevimanus.jpg", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Channallabes apus': {
    image: require('../../assets/reference/channallabes-apus-view-1.jpg'), ratio: 500/223,
    title: "Channallabes_apus.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Hippocampus zosterae': {
    image: require('../../assets/reference/hippocampus-zosterae-view-1.jpg'), ratio: 500/465,
    title: "Hippocampus_zosterae_1.jpg", author: "Will Thomas",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neolamprologus brichardi': {
    image: require('../../assets/reference/neolamprologus-brichardi-view-1.jpg'), ratio: 500/305,
    title: "Neolamprologus_brichardi_young.jpg", author: "Przemysław Malkowski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthochromis polyacanthus': {
    image: require('../../assets/reference/acanthochromis-polyacanthus-view-1.jpg'), ratio: 500/333,
    title: "Acanthochromis_polyacanthus.jpg", author: "Nikita",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Amblyeleotris aurora': {
    image: require('../../assets/reference/amblyeleotris-aurora-view-1.jpg'), ratio: 500/371,
    title: "Amblyeleotris_aurora_Maldives.JPG", author: "Julien Bidet for MDC Seamarc",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Actinia fragacea': {
    image: require('../../assets/reference/actinia-fragacea-view-1.jpg'), ratio: 500/333,
    title: "Actinia_fragacea_(Strawberry_Anemone).JPG", author: "MichaelMaggs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hypselodoris reidi': {
    image: require('../../assets/reference/hypselodoris-reidi-view-1.jpg'), ratio: 500/375,
    title: "Hypselodoris_reidi.jpg", author: "Chad Ordelheide",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ancylomenes venustus': {
    image: require('../../assets/reference/ancylomenes-venustus-view-1.jpg'), ratio: 500/300,
    title: "Partner_Shrimp_(Ancylomenes_venustus)_(6087837593).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Aplysia argus': {
    image: require('../../assets/reference/aplysia-argus-view-1.jpg'), ratio: 500/357,
    title: "Aplysia_argus_Réunion_2.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aplysia juanina': {
    image: require('../../assets/reference/aplysia-juanina-view-1.jpg'), ratio: 500/364,
    title: "Aplysia_juanina_001.jpg", author: "Natural History Museum of Denmark",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Aplysia sowerbyi': {
    image: require('../../assets/reference/aplysia-sowerbyi-view-1.jpg'), ratio: 500/360,
    title: "Aplysia_sowerbyi_001.jpg", author: "Atlas of Living Australia",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Aurelia aurita': {
    image: require('../../assets/reference/aurelia-aurita-view-1.jpg'), ratio: 500/333,
    title: "Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg", author: "Luc Viatour",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Auchenoglanis occidentalis': {
    image: require('../../assets/reference/auchenoglanis-occidentalis-view-1.jpg'), ratio: 500/375,
    title: "Auchenoglanis_occidentalis_01_by_Line1.JPG", author: "Liné1",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Bothus lunatus': {
    image: require('../../assets/reference/bothus-lunatus-view-1.jpg'), ratio: 500/375,
    title: "Bothus_lunatus-StCroix.jpg", author: "Jaro Nemčok",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Apistogramma agassizii': {
    image: require('../../assets/reference/apistogramma-agassizii-view-1.jpg'), ratio: 500/375,
    title: "Apistogramma_agassizii_in_aquarium.jpg", author: "Cisamarc",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chaetodon capistratus': {
    image: require('../../assets/reference/chaetodon-capistratus-view-1.jpg'), ratio: 500/375,
    title: "Chaetodon_capistratus_319310803.jpg", author: "Dan Schofield",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Channa gachua': {
    image: require('../../assets/reference/channa-gachua-view-1.jpg'), ratio: 500/346,
    title: "Channa_gachua_TH203_-_W004.jpg", author: "Acapella",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Centropyge aurantonotus': {
    image: require('../../assets/reference/centropyge-aurantonotus-view-1.jpg'), ratio: 500/335,
    title: "Centropyge_aurantonotus.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Centropyge loricula': {
    image: require('../../assets/reference/centropyge-loricula-view-1.jpg'), ratio: 500/333,
    title: "Flame_angelfish_(Centropyge_loricula).jpg", author: "Andreas März from Darmstadt, Germany",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodon paucifasciatus': {
    image: require('../../assets/reference/chaetodon-paucifasciatus-view-1.jpg'), ratio: 500/375,
    title: "Bep_chaetodon_paucifasciatus.jpg", author: "Bernard E. Picton BernardP",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon ephippium': {
    image: require('../../assets/reference/chaetodon-ephippium-view-1.jpg'), ratio: 500/378,
    title: "Chaetodon_ephippium_PLW_edit.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodon rafflesii': {
    image: require('../../assets/reference/chaetodon-rafflesii-view-1.jpg'), ratio: 500/375,
    title: "Bep_chaetodon_rafflesii.jpg", author: "Bernard E. Picton BernardP",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cephalopholis argus': {
    image: require('../../assets/reference/cephalopholis-argus-view-1.jpg'), ratio: 500/375,
    title: "Cephalopholis_argus,_Maldives.jpg", author: "Mmancq",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Centropyge heraldi': {
    image: require('../../assets/reference/centropyge-heraldi-view-1.jpg'), ratio: 500/334,
    title: "Centropyge_heraldi_Philippines.jpg", author: "seastung",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cantherhines dumerilii': {
    image: require('../../assets/reference/cantherhines-dumerilii-view-1.jpg'), ratio: 500/375,
    title: "Barred_Filefish_‘ō’ili_Cantherhines_dumerilii_2.jpg", author: "HockeyholicAZ",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodontoplus melanosoma': {
    image: require('../../assets/reference/chaetodontoplus-melanosoma-view-1.jpg'), ratio: 500/438,
    title: "Chaetodontoplus_melanosoma,_Kobe.jpg", author: "opencage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Chaetodontoplus septentrionalis': {
    image: require('../../assets/reference/chaetodontoplus-septentrionalis-view-1.jpg'), ratio: 500/281,
    title: "Bluestriped_angelfish_Chaetodontoplus_septentrionalis_Side_1883px.jpg", author: "Photo by and (C)2007 Derek Ramsey ( Ram-Man )",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Acropora verweyi': {
    image: require('../../assets/reference/acropora-verweyi-view-1.jpg'), ratio: 500/375,
    title: "Acropora_verweyi,_coralitos_2.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chromis retrofasciata': {
    image: require('../../assets/reference/chromis-retrofasciata-view-1.jpg'), ratio: 500/375,
    title: "Blackbar_chromis_(Chromis_retrofasciata).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chrysiptera galba': {
    image: require('../../assets/reference/chrysiptera-galba-view-1.jpg'), ratio: 500/375,
    title: "Chrysiptera_galba_-_Geoff_Shuetrim_-_13222422.jpeg", author: "Geoff Shuetrim",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chrysiptera rex': {
    image: require('../../assets/reference/chrysiptera-rex-view-1.jpg'), ratio: 500/375,
    title: "King_demoiselle_(Chrysiptera_rex)_(36830120810).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Cheilinus lunulatus': {
    image: require('../../assets/reference/cheilinus-lunulatus-view-1.jpg'), ratio: 500/302,
    title: "Перистохвостый_хейлин._Cheilinus_lunulatus.Broomtail_Wrasse_DSCF8237WI.jpg", author: "Kora27",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cyphotilapia frontosa': {
    image: require('../../assets/reference/cyphotilapia-frontosa-view-1.jpg'), ratio: 500/351,
    title: "Cyphotilapia_frontosa_-_Tanganjika-Beulenkopf.jpg", author: "5snake5",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Dascyllus aruanus': {
    image: require('../../assets/reference/dascyllus-aruanus-view-1.jpg'), ratio: 500/375,
    title: "Humbug_dascyllus_(Dascyllus_aruanus)_(48652156722).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Crinum thaianum': {
    image: require('../../assets/reference/crinum-thaianum-view-1.jpg'), ratio: 500/333,
    title: "Crinum_thaianum_in_Thailand.jpg", author: "Ito Y, Barfod A",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cryptocoryne wendtii': {
    image: require('../../assets/reference/cryptocoryne-wendtii-view-1.jpg'), ratio: 500/332,
    title: "Cryptocoryne_wendtii.JPG", author: "Haplochromis",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Dascyllus albisella': {
    image: require('../../assets/reference/dascyllus-albisella-view-1.jpg'), ratio: 500/500,
    title: "Dascyllus_albisella_2.jpg", author: "Danbirchall at English Wikipedia",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Dascyllus reticulatus': {
    image: require('../../assets/reference/dascyllus-reticulatus-view-1.jpg'), ratio: 500/375,
    title: "Dascyllus_reticulatus_(Reticulated_dascyllus).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dascyllus flavicaudus': {
    image: require('../../assets/reference/dascyllus-flavicaudus-view-1.jpg'), ratio: 500/376,
    title: "Pomacentridae_-_Dascyllus_flavicaudus.JPG", author: "Hectonichus",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Coryphopterus glaucofraenum': {
    image: require('../../assets/reference/coryphopterus-glaucofraenum-view-1.jpg'), ratio: 500/745,
    title: "Coryphopterus_glaucofraenum.jpg", author: "LASZLO ILYES (laszlo-photo) from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ctenolucius hujeta': {
    image: require('../../assets/reference/ctenolucius-hujeta-view-1.jpg'), ratio: 500/250,
    title: "Amerikanischer_Hechtsalmler_Ctenolucius_hujeta_Tierpark_Hellabrunn-1.jpg", author: "Rufus46",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cerithium rostratum': {
    image: require('../../assets/reference/cerithium-rostratum-view-1.jpg'), ratio: 500/368,
    title: "Cerithium_rostratum_(de_nuit).jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Etheostoma caeruleum': {
    image: require('../../assets/reference/etheostoma-caeruleum-view-1.jpg'), ratio: 500/311,
    title: "Rainbow_Darter-Etheostoma_caeruleum,_Grannis_Creek_WMA,_IA.jpg", author: "Dhester88",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Egeria densa': {
    image: require('../../assets/reference/egeria-densa-view-1.jpg'), ratio: 500/333,
    title: "Egeria_densa_iceland.JPG", author: "Lara Gudmundsdottir",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Eleocharis acicularis': {
    image: require('../../assets/reference/eleocharis-acicularis-view-1.jpg'), ratio: 500/375,
    title: "Eleocharis_acicularis.jpeg", author: "Kristian Peters -- Fabelfroh 07:18, 1 July 2007 (UTC)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Elacatinus puncticulatus': {
    image: require('../../assets/reference/elacatinus-puncticulatus-view-1.jpg'), ratio: 500/281,
    title: "Elacatinus_puncticulatus.JPG", author: "Cjarvis42",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Epicystis crucifer': {
    image: require('../../assets/reference/epicystis-crucifer-view-1.jpg'), ratio: 500/375,
    title: "Epicystis_crucifer_(Beaded_anemone).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ekemblemaria myersi': {
    image: require('../../assets/reference/ekemblemaria-myersi-view-1.jpg'), ratio: 500/667,
    title: "Ekemblemaria_myersi.jpg", author: "Uma Mezzanotte",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Euphyllia ancora': {
    image: require('../../assets/reference/euphyllia-ancora-view-1.jpg'), ratio: 500/750,
    title: "Coral_(Euphyllia_ancora),_Anilao,_Filipinas,_2023-08-22,_DD_292.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Eigenmannia virescens': {
    image: require('../../assets/reference/eigenmannia-virescens-view-1.jpg'), ratio: 500/314,
    title: "Eigenmannia_virescens_000.jpg", author: "Luis Ruiz Berti",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Dunckerocampus pessuliferus': {
    image: require('../../assets/reference/dunckerocampus-pessuliferus-view-1.jpg'), ratio: 500/667,
    title: "Dunckerocampus_pessuliferus.jpg", author: "Elias Levy",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Fissidens fontanus': {
    image: require('../../assets/reference/fissidens-fontanus-view-1.jpg'), ratio: 500/375,
    title: "Fissidens_fontanus_-_Turner_Brockman_-_423230342.jpeg", author: "Turner Brockman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heteractis magnifica': {
    image: require('../../assets/reference/heteractis-magnifica-view-1.jpg'), ratio: 500/667,
    title: "Amphiprion_perideraion_(Pink_anemonefish)_in_Heteractis_magnifica_(Magnificent_sea_anemone).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Heteractis crispa': {
    image: require('../../assets/reference/heteractis-crispa-view-1.jpg'), ratio: 500/500,
    title: "Anémona_de_mar_(Heteractis_crispa),_parque_nacional_Ras_Muhammad,_Egipto,_2022-03-29,_DD_43.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heliopora coerulea': {
    image: require('../../assets/reference/heliopora-coerulea-view-1.jpg'), ratio: 500/375,
    title: "Heliopora_coerulea_Maldives.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Gobioides broussonnetii': {
    image: require('../../assets/reference/gobioides-broussonnetii-view-1.jpg'), ratio: 500/282,
    title: "Gobioides_broussonnetii_-_Gobie_violet_-_Aqua_Porte_Dorée_13.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fromia monilis': {
    image: require('../../assets/reference/fromia-monilis-view-1.jpg'), ratio: 500/375,
    title: "Goniasteridae_-_Fromia_monilis.jpg", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Fromia milleporella': {
    image: require('../../assets/reference/fromia-milleporella-view-1.jpg'), ratio: 500/376,
    title: "Fromia_milleporella_Madhirivaadhoo.JPG", author: "Ahmed Abdul Rahman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Helanthium tenellum': {
    image: require('../../assets/reference/helanthium-tenellum-view-1.jpg'), ratio: 500/667,
    title: "Helanthium_tenellum_iNat-438373304.jpg", author: "Fabrício Mil Homens Riella",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Fromia ghardaqana': {
    image: require('../../assets/reference/fromia-ghardaqana-view-1.jpg'), ratio: 500/375,
    title: "Fromia_ghardaqana2.jpg", author: "Fernando Herranz Martín",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Aplysia brasiliana': {
    image: require('../../assets/reference/aplysia-brasiliana-view-1.jpg'), ratio: 500/245,
    title: "Aplysia_brasiliana_(mottled_sea_hare)_(Sanibel_Island,_Florida,_USA)_3_(24530149092).jpg", author: "James St. John",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Actinia mediterranea': {
    image: require('../../assets/reference/actinia-mediterranea-view-1.jpg'), ratio: 500/375,
    title: "Actinia_mediterranea.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Labeo chrysophekadion': {
    image: require('../../assets/reference/labeo-chrysophekadion-view-1.jpg'), ratio: 500/343,
    title: "Black_Sharkminnow_(Labeo_chrysophekadion)_(8683050709).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Hypsoblennius exstochilus': {
    image: require('../../assets/reference/hypsoblennius-exstochilus-view-1.jpg'), ratio: 500/375,
    title: "Hypsoblennius_exstochilus.jpg", author: "Sue",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hydrocynus goliath': {
    image: require('../../assets/reference/hydrocynus-goliath-view-1.jpg'), ratio: 500/282,
    title: "Hydrocynus_goliath_-_Poisson-chien_-_Aqua_porte_Dorée_06.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Lima scabra': {
    image: require('../../assets/reference/lima-scabra-view-1.jpg'), ratio: 500/667,
    title: "Lima_scabra.jpg", author: "Matthew Hoelscher",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Laetacara curviceps': {
    image: require('../../assets/reference/laetacara-curviceps-view-1.jpg'), ratio: 500/333,
    title: "Laetacara_Curviceps.jpg", author: "Dnoerholm",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Lythrypnus dalli': {
    image: require('../../assets/reference/lythrypnus-dalli-view-1.jpg'), ratio: 500/291,
    title: "Lythrypnus_dalli_pair.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ludwigia glandulosa': {
    image: require('../../assets/reference/ludwigia-glandulosa-view-1.jpg'), ratio: 500/271,
    title: "Ludwigia_glandulosa_(4830440340).jpg", author: "Andreea Filip",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Marsilea hirsuta': {
    image: require('../../assets/reference/marsilea-hirsuta-view-1.jpg'), ratio: 500/357,
    title: "Marsilea_hirsuta_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Mycteroperca rosacea': {
    image: require('../../assets/reference/mycteroperca-rosacea-view-1.jpg'), ratio: 500/333,
    title: "Cabrilla_sardinera_(Mycteroperca_rosacea),_Cabo_Pulmo,_Baja_California,_México,_2024-12-19,_DD_39.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Meuschenia hippocrepis': {
    image: require('../../assets/reference/meuschenia-hippocrepis-view-1.jpg'), ratio: 500/375,
    title: "Meuschenia_hippocrepis_P1020936.JPG", author: "Peter Southwood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Mylossoma aureum': {
    image: require('../../assets/reference/mylossoma-aureum-view-1.jpg'), ratio: 500/333,
    title: "Mylossoma_aureum.jpg", author: "Clinton & Charles Robertson",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Nannostomus unifasciatus': {
    image: require('../../assets/reference/nannostomus-unifasciatus-view-1.jpg'), ratio: 330/440,
    title: "Nannostomus_unifasciatus.jpg", author: "Lochrian",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Marsilea minuta': {
    image: require('../../assets/reference/marsilea-minuta-view-1.jpg'), ratio: 500/332,
    title: "Marsilea_minuta_9090.jpg", author: "Vengolis",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Murdannia keisak': {
    image: require('../../assets/reference/murdannia-keisak-view-1.jpg'), ratio: 500/889,
    title: "Murdannia_keisak_155377473.jpg", author: "Erin Lalime",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Melanotaenia trifasciata': {
    image: require('../../assets/reference/melanotaenia-trifasciata-view-1.jpg'), ratio: 500/295,
    title: "Melanotaenia_trifasciata_2zz2.jpg", author: "LucasWhiteford6958",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Mayaca fluviatilis': {
    image: require('../../assets/reference/mayaca-fluviatilis-view-1.jpg'), ratio: 500/375,
    title: "Mayaca_fluviatilis_-_Turner_Brockman_-_768737200.jpeg", author: "Turner Brockman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Micranthemum glomeratum': {
    image: require('../../assets/reference/micranthemum-glomeratum-view-1.jpg'), ratio: 500/375,
    title: "Micranthemum_glomeratum_-_Kevin_Faccenda_-_288104580.jpeg", author: "Kevin Faccenda",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora subglabra': {
    image: require('../../assets/reference/acropora-subglabra-view-1.jpg'), ratio: 500/375,
    title: "Acropora_subglabra_-_luluchouette_-_189819711.jpeg", author: "luluchouette",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Calcinus morgani': {
    image: require('../../assets/reference/calcinus-morgani-view-1.jpg'), ratio: 500/384,
    title: "Calcinus_morgani.JPG", author: "Philippe Boujon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chromodoris mandapamensis': {
    image: require('../../assets/reference/chromodoris-mandapamensis-view-1.jpg'), ratio: 500/300,
    title: "Chromodoris_mandapamensis.jpg", author: "Chaloklum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Hypselodoris roo': {
    image: require('../../assets/reference/hypselodoris-roo-view-1.jpg'), ratio: 500/334,
    title: "B177490_Hypselodoris_roo.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Neolamprologus similis': {
    image: require('../../assets/reference/neolamprologus-similis-view-1.jpg'), ratio: 500/545,
    title: "Neolamprologus_similis.jpg", author: "Berzentei, Yvonne ( Turkans )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ostorhinchus nigrofasciatus': {
    image: require('../../assets/reference/ostorhinchus-nigrofasciatus-view-1.jpg'), ratio: 500/333,
    title: "Apogónido_(Ostorhinchus_nigrofasciatus),_Mauricio,_2025-09-23,_DD_59.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ophiocoma scolopendrina': {
    image: require('../../assets/reference/ophiocoma-scolopendrina-view-1.jpg'), ratio: 500/374,
    title: "Ophiocomidae_-_Ophiocoma_scolopendrina.jpg", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora polystoma': {
    image: require('../../assets/reference/acropora-polystoma-view-1.jpg'), ratio: 500/375,
    title: "Acropora_polystoma_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aplysia oculifera': {
    image: require('../../assets/reference/aplysia-oculifera-view-1.jpg'), ratio: 500/357,
    title: "Aplysia_oculifera,_de_nuit.jpg", author: "Isabelle Preud'homme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Platax orbicularis': {
    image: require('../../assets/reference/platax-orbicularis-view-1.jpg'), ratio: 500/362,
    title: "Pez_murciélago_orbicular_(Platax_orbicularis),_mar_Rojo,_Egipto,_2023-04-19,_DD_01.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pomacanthus imperator': {
    image: require('../../assets/reference/pomacanthus-imperator-view-1.jpg'), ratio: 500/332,
    title: "Emperor_Angelfish,_Western_form_-_Pomacanthus_imperator_1.jpg", author: "Francois Libert",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Paraluteres prionurus': {
    image: require('../../assets/reference/paraluteres-prionurus-view-1.jpg'), ratio: 500/375,
    title: "False_puffer_adult_male_(Paraluteres_prionurus)_(36899131702).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pictichromis paccagnellae': {
    image: require('../../assets/reference/pictichromis-paccagnellae-view-1.jpg'), ratio: 500/403,
    title: "Pictichromis_paccagnellae.jpg", author: "Jenny (JennyHuang) from Taipei",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Platax pinnatus': {
    image: require('../../assets/reference/platax-pinnatus-view-1.jpg'), ratio: 500/375,
    title: "Platax_pinnatus03.jpg", author: "Liné1",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Parupeneus multifasciatus': {
    image: require('../../assets/reference/parupeneus-multifasciatus-view-1.jpg'), ratio: 500/375,
    title: "Manybar_goatfish_(Parupeneus_multifasciatus)_(42009792022).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paracirrhites forsteri': {
    image: require('../../assets/reference/paracirrhites-forsteri-view-1.jpg'), ratio: 500/300,
    title: "Blackside_Hawkfish_(Paracirrhites_forsteri)_(6056321818).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pomacentrus caeruleus': {
    image: require('../../assets/reference/pomacentrus-caeruleus-view-1.jpg'), ratio: 500/384,
    title: "Pomacentrus_caeruleus_Réunion_2.JPG", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Periclimenes brevicarpalis': {
    image: require('../../assets/reference/periclimenes-brevicarpalis-view-1.jpg'), ratio: 500/333,
    title: "Camarón_de_anémona_de_vidrio_(Periclimenes_brevicarpalis)_en_una_anémona_alfombra_de_Mertens_(Stichodactyla_mertensii),_Anilao,_Filipinas,_2023-08-22,_DD_228.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phyllanthus fluitans': {
    image: require('../../assets/reference/phyllanthus-fluitans-view-1.jpg'), ratio: 500/375,
    title: "Phyllanthus_fluitans_2010-06-20_01.jpg", author: "Agnieszka Kwiecień, Nova",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pterois miles': {
    image: require('../../assets/reference/pterois-miles-view-1.jpg'), ratio: 500/331,
    title: "Pterois_miles_at_Alexandria_Aquarium_by_Hatem_Moushir_1.JPG", author: "Hatem Moushir",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudoplatystoma tigrinum': {
    image: require('../../assets/reference/pseudoplatystoma-tigrinum-view-1.jpg'), ratio: 500/283,
    title: "Pseudoplatystoma_tigrinum.jpg", author: "floato from Manchester",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Rasboroides vaterifloris': {
    image: require('../../assets/reference/rasboroides-vaterifloris-view-1.jpg'), ratio: 500/337,
    title: "Rasboroides_vaterifloris.jpg", author: "Rupert A. Collins",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pseudochromis springeri': {
    image: require('../../assets/reference/pseudochromis-springeri-view-1.jpg'), ratio: 500/333,
    title: "Pseudochromis_springeri.JPG", author: "PilarMeca",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pseudochromis flavivertex': {
    image: require('../../assets/reference/pseudochromis-flavivertex-view-1.jpg'), ratio: 500/385,
    title: "Pseudochromis_flavivertex.jpg", author: "Rob",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pseudochromis cyanotaenia': {
    image: require('../../assets/reference/pseudochromis-cyanotaenia-view-1.jpg'), ratio: 500/320,
    title: "Pseudochromis_cyanotaenia_juvenile.jpg", author: "Rainer Kretzberg",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Ranunculus inundatus': {
    image: require('../../assets/reference/ranunculus-inundatus-view-1.jpg'), ratio: 500/375,
    title: "Ranunculus_inundatus_habit2_(17981491212).jpg", author: "Harry Rose from South West Rocks, Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ptereleotris heteroptera': {
    image: require('../../assets/reference/ptereleotris-heteroptera-view-1.jpg'), ratio: 500/319,
    title: "Blacktail_goby_Ptereleotris_heteroptera_(Bleeker,_1855).jpg", author: "User:OpenCage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Rotala rotundifolia': {
    image: require('../../assets/reference/rotala-rotundifolia-view-1.jpg'), ratio: 500/595,
    title: "Rotala_rotundifolia.jpg", author: "Vinayaraj",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Stichodactyla haddoni': {
    image: require('../../assets/reference/stichodactyla-haddoni-view-1.jpg'), ratio: 500/375,
    title: "Stichodactyla_haddoni_01_by_Line1.JPG", author: "Liné1",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Stichodactyla gigantea': {
    image: require('../../assets/reference/stichodactyla-gigantea-view-1.jpg'), ratio: 500/375,
    title: "Stichodactyla_gigantea,_Amphiprion_percula.jpeg", author: "Anne Hoggett",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Riccardia chamedryfolia': {
    image: require('../../assets/reference/riccardia-chamedryfolia-view-1.jpg'), ratio: 500/375,
    title: "Riccardia_chamedryfolia.jpeg", author: "Kristian Peters ( Fabelfroh )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Sphaeramia orbicularis': {
    image: require('../../assets/reference/sphaeramia-orbicularis-view-1.jpg'), ratio: 500/333,
    title: "Sphaeramia_orbicularis-Orbic_Cardinal.jpg", author: "Sushi Girl1995",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Stonogobiops yasha': {
    image: require('../../assets/reference/stonogobiops-yasha-view-1.jpg'), ratio: 500/410,
    title: "Stonogobiops_yasha-Yasha_Goby.jpg", author: "Sushi Girl1995",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Soleichthys heterorhinos': {
    image: require('../../assets/reference/soleichthys-heterorhinos-view-1.jpg'), ratio: 500/372,
    title: "Blue_Edged_Sole_-_Soleichthys_heterorhinos.jpg", author: "Bernd",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Stichopus chloronotus': {
    image: require('../../assets/reference/stichopus-chloronotus-view-1.jpg'), ratio: 500/375,
    title: "Stichopus_chloronotus_Réunion.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Salvinia minima': {
    image: require('../../assets/reference/salvinia-minima-view-1.jpg'), ratio: 500/357,
    title: "Salvinia_minima_kz04.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Sagittaria subulata': {
    image: require('../../assets/reference/sagittaria-subulata-view-1.jpg'), ratio: 500/333,
    title: "Sagittaria_subulata_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Stenopus pyrsonotus': {
    image: require('../../assets/reference/stenopus-pyrsonotus-view-1.jpg'), ratio: 500/375,
    title: "Stenopus_pyrsonotus_(MNHN-IU-2013-6919)_2.jpeg", author: "CORBARI & POUPIN",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Sphaerichthys vaillanti': {
    image: require('../../assets/reference/sphaerichthys-vaillanti-view-1.jpg'), ratio: 500/375,
    title: "Sphaerichthys_vaillanti_above_Java_moss.jpg", author: "Gouramii",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Amblyeleotris steinitzi': {
    image: require('../../assets/reference/amblyeleotris-steinitzi-view-1.jpg'), ratio: 500/374,
    title: "Amblyeleotris_steinitzi_(Steinitz's_Shrimpgoby).jpg", author: "Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amphiprion polymnus': {
    image: require('../../assets/reference/amphiprion-polymnus-view-1.jpg'), ratio: 500/327,
    title: "Amphiprion_polymnus_in_Ko_Tao,_Thailand_1798.jpg", author: "Amada44",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amblyeleotris randalli': {
    image: require('../../assets/reference/amblyeleotris-randalli-view-1.jpg'), ratio: 500/375,
    title: "Amblyeleotris_randalli.jpg", author: "Chika Watanabe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acropora nana': {
    image: require('../../assets/reference/acropora-nana-view-1.jpg'), ratio: 500/460,
    title: "Acropora_nana,_Mer.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Atractosteus spatula': {
    image: require('../../assets/reference/atractosteus-spatula-view-1.jpg'), ratio: 500/284,
    title: "Atractosteus_spatula_(Alligatorhecht).jpg", author: "Cymothoa exigua",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chaetodermis penicilligerus': {
    image: require('../../assets/reference/chaetodermis-penicilligerus-view-1.jpg'), ratio: 500/375,
    title: "Chaetodermis_penicilligerus.402_-_Aquarium_Finisterrae.jpg", author: "Fernando Losada Rodríguez",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cheilodipterus quinquelineatus': {
    image: require('../../assets/reference/cheilodipterus-quinquelineatus-view-1.jpg'), ratio: 500/333,
    title: "Apogónido_(Cheilodipterus_quinquelineatus),_mar_Rojo,_Egipto,_2023-04-17,_DD_150.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pomacentrus pavo': {
    image: require('../../assets/reference/pomacentrus-pavo-view-1.jpg'), ratio: 500/375,
    title: "Pomacentrus_pavo_-_Blue_damsel_fish_(11006847895).jpg", author: "dr.scott.mills",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Hypselodoris peasei': {
    image: require('../../assets/reference/hypselodoris-peasei-view-1.jpg'), ratio: 500/334,
    title: "Hypselodoris_peasei_459594820.jpg", author: "Robin White",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hypselodoris skyleri': {
    image: require('../../assets/reference/hypselodoris-skyleri-view-1.jpg'), ratio: 500/334,
    title: "Hypselodoris_skyleri_333318304.jpg", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Balistes vetula': {
    image: require('../../assets/reference/balistes-vetula-view-1.jpg'), ratio: 500/333,
    title: "Atlantic_coral_reef_exhibit_Baltimore_Aquarium_Balistes_vetula.jpg", author: "PlanespotterA320",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora vaughani': {
    image: require('../../assets/reference/acropora-vaughani-view-1.jpg'), ratio: 500/375,
    title: "Acropora_vaughani,_Poruma_2.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Lysmata californica': {
    image: require('../../assets/reference/lysmata-californica-view-1.jpg'), ratio: 500/587,
    title: "Lysmata_californica_California_ScienCenter_9.jpg", author: "DarkNight0917",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phyllidia ovata': {
    image: require('../../assets/reference/phyllidia-ovata-view-1.jpg'), ratio: 500/820,
    title: "Phyllidia_ovata_(Dorsal_view).jpg", author: "Heike Wägele, Lina Marie Raubold, Adelfia Papu, Nani Undap, Nathalie Yonow",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Galaxea fascicularis': {
    image: require('../../assets/reference/galaxea-fascicularis-view-1.jpg'), ratio: 500/333,
    title: "Coral_(Galaxea_fascicularis),_mar_Rojo,_Egipto,_2023-04-18,_DD_128.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora digitifera': {
    image: require('../../assets/reference/acropora-digitifera-view-1.jpg'), ratio: 500/375,
    title: "Acropora_digitifera_Maldives_2.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora listeri': {
    image: require('../../assets/reference/acropora-listeri-view-1.jpg'), ratio: 500/375,
    title: "Acropora_listeri_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phyllidia rueppelii': {
    image: require('../../assets/reference/phyllidia-rueppelii-view-1.jpg'), ratio: 500/375,
    title: "Phyllidia_rueppelii_Egypt.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Haliotis brazieri': {
    image: require('../../assets/reference/haliotis-brazieri-view-1.jpg'), ratio: 500/375,
    title: "Haliotis_brazieri.jpg", author: "Thomas Mesaglio",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Montipora aequituberculata': {
    image: require('../../assets/reference/montipora-aequituberculata-view-1.jpg'), ratio: 500/375,
    title: "Montipora_aequituberculata,_margen_colonia.jpeg", author: "Anne Hoggett",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pocillopora meandrina': {
    image: require('../../assets/reference/pocillopora-meandrina-view-1.jpg'), ratio: 500/375,
    title: "Pocillopora_meandrina_with_a_resident_fish.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hypselodoris kaname': {
    image: require('../../assets/reference/hypselodoris-kaname-view-1.jpg'), ratio: 500/434,
    title: "Hypselodoris_kaname,_Bali.jpg", author: "Steve Chils",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hypselodoris iacula': {
    image: require('../../assets/reference/hypselodoris-iacula-view-1.jpg'), ratio: 500/222,
    title: "Hypselodoris_iacula.jpg", author: "Steve Childs",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Calcinus tubularis': {
    image: require('../../assets/reference/calcinus-tubularis-view-1.jpg'), ratio: 500/375,
    title: "Calcinus_tubularis_1.jpg", author: "Federico Stefanelli (nelli federico)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Anemonia alicemartinae': {
    image: require('../../assets/reference/anemonia-alicemartinae-view-1.jpg'), ratio: 500/375,
    title: "Anemonia_alicemartinae.jpg", author: "Erasmo Macaya",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Aplysia rudmani': {
    image: require('../../assets/reference/aplysia-rudmani-view-1.jpg'), ratio: 500/352,
    title: "Aplysia_rudmani_001.jpg", author: "Shaunak Modi",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chromodoris colemani': {
    image: require('../../assets/reference/chromodoris-colemani-view-1.jpg'), ratio: 500/375,
    title: "Chromodoris_colemani_(27799593395).jpg", author: "Rickard Zerpe",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Acropora cerealis': {
    image: require('../../assets/reference/acropora-cerealis-view-1.jpg'), ratio: 500/375,
    title: "Acropora_cerealis.jpg", author: "Kate Osborne",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Trapezia flavopunctata': {
    image: require('../../assets/reference/trapezia-flavopunctata-view-1.jpg'), ratio: 500/396,
    title: "Trapezia_flavopunctata,_caché_dans_un_Pocillopora_eydouxi.JPG", author: "Philippe Boujon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hypselodoris bullockii': {
    image: require('../../assets/reference/hypselodoris-bullockii-view-1.jpg'), ratio: 500/375,
    title: "Hypselodoris_bullockii.JPG", author: "Alexander Vasenin",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Stenopus scutellatus': {
    image: require('../../assets/reference/stenopus-scutellatus-view-1.jpg'), ratio: 500/332,
    title: "Stenopus_scutellatus_(MNHN-IU-2013-2440).jpeg", author: "Corbari L.",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Lysmata boggessi': {
    image: require('../../assets/reference/lysmata-boggessi-view-1.jpg'), ratio: 500/332,
    title: "Lysmata_boggessi.jpg", author: "chprieur",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromis chromis': {
    image: require('../../assets/reference/chromis-chromis-view-1.jpg'), ratio: 500/431,
    title: "Chromis_chromis_(Linnaeus,_1758)_-_juvénile.jpg", author: "Parent Géry",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hypselodoris bennetti': {
    image: require('../../assets/reference/hypselodoris-bennetti-view-1.jpg'), ratio: 500/359,
    title: "Hypselodoris_bennetti.jpg", author: "Richard Ling",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Rhynchocinetes uritai': {
    image: require('../../assets/reference/rhynchocinetes-uritai-view-1.jpg'), ratio: 500/332,
    title: "Rhynchocinetes_uritai(Shimoda,Shizuoka,Japan,2007).jpg", author: "Seotaro",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora gemmifera': {
    image: require('../../assets/reference/acropora-gemmifera-view-1.jpg'), ratio: 500/375,
    title: "Acropora_gemmifera_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holothuria whitmaei': {
    image: require('../../assets/reference/holothuria-whitmaei-view-1.jpg'), ratio: 500/293,
    title: "Holothuria_whitmaei_(19260385).jpg", author: "Don Loarie",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Calcinus pictus': {
    image: require('../../assets/reference/calcinus-pictus-view-1.jpg'), ratio: 500/375,
    title: "Calcinus_pictus-Hawaiian_Snakehead_Cowrie.jpg", author: "peterwchen",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hypselodoris kanga': {
    image: require('../../assets/reference/hypselodoris-kanga-view-1.jpg'), ratio: 500/317,
    title: "Hypselodoris_kanga.jpg", author: "Steve Childs",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Fromia hemiopla': {
    image: require('../../assets/reference/fromia-hemiopla-view-1.jpg'), ratio: 500/333,
    title: "Armoured_sea_star,_Fromia_hemiopla.jpg", author: "Vardhan Patankar",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hypselodoris decorata': {
    image: require('../../assets/reference/hypselodoris-decorata-view-1.jpg'), ratio: 500/334,
    title: "20150914-B150043-Hypselodoris_decorata.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Lysmata wurdemanni': {
    image: require('../../assets/reference/lysmata-wurdemanni-view-1.jpg'), ratio: 500/213,
    title: "Lysmata_wurdemanni_(I0560)_(15872417089).jpg", author: "Smithsonian Environmental Research Center",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chromodoris striatella': {
    image: require('../../assets/reference/chromodoris-striatella-view-1.jpg'), ratio: 500/338,
    title: "Chromodoris_striatella-4.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Condylactis gigantea': {
    image: require('../../assets/reference/condylactis-gigantea-view-1.jpg'), ratio: 500/375,
    title: "Condylactis_gigantea_(Giant_Anemone)_red_base.jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthastrea rotundoflora': {
    image: require('../../assets/reference/acanthastrea-rotundoflora-view-1.jpg'), ratio: 500/448,
    title: "Acanthastrea_rotundoflora_-_Debra_Baker_-_395117496.jpeg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Fromia polypora': {
    image: require('../../assets/reference/fromia-polypora-view-1.jpg'), ratio: 500/375,
    title: "Fromia_polypora.jpg", author: "Richard Ling from NSW, Australia",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Paguristes ulreyi': {
    image: require('../../assets/reference/paguristes-ulreyi-view-1.jpg'), ratio: 500/667,
    title: "Paguristes_ulreyi_-_Lesley_Kresie_-_253243564.jpeg", author: "Lesley Kresie",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Phyllidia tula': {
    image: require('../../assets/reference/phyllidia-tula-view-1.jpg'), ratio: 500/376,
    title: "Phyllidia_tula.jpg", author: "Steve Childs from Lancaster, UK",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hypselodoris juniperae': {
    image: require('../../assets/reference/hypselodoris-juniperae-view-1.jpg'), ratio: 500/334,
    title: "20141220-B140752_Hypselodoris_juniperae.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hypselodoris infucata': {
    image: require('../../assets/reference/hypselodoris-infucata-view-1.jpg'), ratio: 500/334,
    title: "20170121-B177382-Hypselodoris_infucata.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hypselodoris violabranchia': {
    image: require('../../assets/reference/hypselodoris-violabranchia-view-1.jpg'), ratio: 500/375,
    title: "Hypselodoris_violabranchia.jpg", author: "Chad Ordelheide",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Holothuria forskali': {
    image: require('../../assets/reference/holothuria-forskali-view-1.jpg'), ratio: 500/375,
    title: "Holothuria_forskali_Rab2011_h_3798.JPG", author: "Rpillon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora pharaonis': {
    image: require('../../assets/reference/acropora-pharaonis-view-1.jpg'), ratio: 500/375,
    title: "Acropora_pharaonis_-_Juraj_Ahel_-_245342645.jpeg", author: "Juraj Ahel",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Galaxea acrhelia': {
    image: require('../../assets/reference/galaxea-acrhelia-view-1.jpg'), ratio: 500/454,
    title: "Galaxea_acrhelia.jpg", author: "Michelle Jonker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Phyllidia elegans': {
    image: require('../../assets/reference/phyllidia-elegans-view-1.jpg'), ratio: 500/333,
    title: "Babosa_de_mar_(Phyllidia_elegans),_Anilao,_Filipinas,_2023-08-22,_DD_154.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Sabellastarte spectabilis': {
    image: require('../../assets/reference/sabellastarte-spectabilis-view-1.jpg'), ratio: 500/500,
    title: "Gusano_plumero_tropical_(Sabellastarte_spectabilis),_Anilao,_Filipinas,_2023-08-22,_DD_191.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora monticulosa': {
    image: require('../../assets/reference/acropora-monticulosa-view-1.jpg'), ratio: 500/375,
    title: "Acropora_monticulosa_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora samoensis': {
    image: require('../../assets/reference/acropora-samoensis-view-1.jpg'), ratio: 500/383,
    title: "Acropora_samoensis,_Mer.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hypselodoris lacuna': {
    image: require('../../assets/reference/hypselodoris-lacuna-view-1.jpg'), ratio: 500/334,
    title: "B179136_Hypselodoris_lacuna.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromodoris willani': {
    image: require('../../assets/reference/chromodoris-willani-view-1.jpg'), ratio: 500/333,
    title: "Babosa_de_mar_(Chromodoris_willani),_Anilao,_Filipinas,_2023-08-24,_DD_34.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phyllidia koehleri': {
    image: require('../../assets/reference/phyllidia-koehleri-view-1.jpg'), ratio: 500/357,
    title: "Phyllidia_koehleri.jpg", author: "J Hinterkircher / N Yonow",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Calcinus guamensis': {
    image: require('../../assets/reference/calcinus-guamensis-view-1.jpg'), ratio: 500/500,
    title: "Calcinus_guamensis_-_Thomas_Irvine_-_453894550.jpeg", author: "Thomas Irvine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hygrophila difformis': {
    image: require('../../assets/reference/hygrophila-difformis-view-1.jpg'), ratio: 500/570,
    title: "Hygrophila_difformis_also_known_as_water_wisteria_Submerged_and_Emmersed_growth.jpg", author: "Kephalian",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hygrophila corymbosa': {
    image: require('../../assets/reference/hygrophila-corymbosa-view-1.jpg'), ratio: 500/375,
    title: "Hygrophila_corymbosa.JPG", author: "Solidpicture",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Hydnophora exesa': {
    image: require('../../assets/reference/hydnophora-exesa-view-1.jpg'), ratio: 500/375,
    title: "Hydnophora_exesa,_Lizard.jpeg", author: "Ryan McMinds",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cerithium nesioticum': {
    image: require('../../assets/reference/cerithium-nesioticum-view-1.jpg'), ratio: 500/381,
    title: "Cerithium_nesioticum.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hypselodoris zebrina': {
    image: require('../../assets/reference/hypselodoris-zebrina-view-1.jpg'), ratio: 500/334,
    title: "Hypselodoris_zebrina_98083971.jpg", author: "Shaunak Modi",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Trochus intextus': {
    image: require('../../assets/reference/trochus-intextus-view-1.jpg'), ratio: 500/500,
    title: "Caracol_marino_(Trochus_intextus),_mar_Rojo,_Egipto,_2023-04-16,_DD_56.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora anthocercis': {
    image: require('../../assets/reference/acropora-anthocercis-view-1.jpg'), ratio: 500/310,
    title: "Acropora_anthocercis.jpg", author: "Michelle Jonker",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Tubastraea faulkneri': {
    image: require('../../assets/reference/tubastraea-faulkneri-view-1.jpg'), ratio: 500/375,
    title: "Tubastraea_faulkneri_(Cup_coral).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Lobelia cardinalis': {
    image: require('../../assets/reference/lobelia-cardinalis-view-1.jpg'), ratio: 500/804,
    title: "Lobelia_cardinalis_habit.jpg", author: "Hardyplants",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Goniopora columna': {
    image: require('../../assets/reference/goniopora-columna-view-1.jpg'), ratio: 500/376,
    title: "Poritidae_-_Goniopora_columna-002.jpg", author: "Hectonichus",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromodoris annae': {
    image: require('../../assets/reference/chromodoris-annae-view-1.jpg'), ratio: 500/337,
    title: "Chromodoris_annae.jpg", author: "Steve Childs from Lancaster, UK",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chromodoris hamiltoni': {
    image: require('../../assets/reference/chromodoris-hamiltoni-view-1.jpg'), ratio: 500/353,
    title: "Chromodoris_hamiltoni-1.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora globiceps': {
    image: require('../../assets/reference/acropora-globiceps-view-1.jpg'), ratio: 500/375,
    title: "Acropora_globiceps_Maldives.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Tubastraea micranthus': {
    image: require('../../assets/reference/tubastraea-micranthus-view-1.jpg'), ratio: 500/500,
    title: "Coral_(Tubastraea_micranthus),_mar_Rojo,_Egipto,_2023-04-16,_DD_31.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Vallisneria spiralis': {
    image: require('../../assets/reference/vallisneria-spiralis-view-1.jpg'), ratio: 500/750,
    title: "Vallisneria_spiralis.jpg", author: "Lara Gudmundsdottir",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Terapon jarbua': {
    image: require('../../assets/reference/terapon-jarbua-view-1.jpg'), ratio: 500/375,
    title: "Terapon_jarbua.jpg", author: "Sahat Ratmuangkhwang",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Thalassoma newtoni': {
    image: require('../../assets/reference/thalassoma-newtoni-view-1.jpg'), ratio: 500/374,
    title: "Newton's_Wrasse,_Thalassoma_newtoni,_2,_Principe,_São_Tomé.jpg", author: "(c) Thibaud Aronson, some rights reserved (CC BY-SA)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fungia repanda': {
    image: require('../../assets/reference/fungia-repanda-view-1.jpg'), ratio: 500/351,
    title: "Mushroom_Coral_(Fungia_repanda)_-_GRB.JPG", author: "George Berninger",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora nasuta': {
    image: require('../../assets/reference/acropora-nasuta-view-1.jpg'), ratio: 500/331,
    title: "Acropora_nasuta_by_Ewa_Barska_-_no_watermark.jpg", author: "Ewa Barska",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Condylactis aurantiaca': {
    image: require('../../assets/reference/condylactis-aurantiaca-view-1.jpg'), ratio: 500/500,
    title: "Anémona_de_mar_(Condylactis_aurantiaca),_Pistol_Bay,_Pafos,_Chipre,_2021-12-12,_DD_12.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Meiacanthus atrodorsalis': {
    image: require('../../assets/reference/meiacanthus-atrodorsalis-view-1.jpg'), ratio: 500/375,
    title: "Yellowtail_fangblenny_(Meiacanthus_atrodorsalis)_(41734731570).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hypselodoris pulchella': {
    image: require('../../assets/reference/hypselodoris-pulchella-view-1.jpg'), ratio: 500/266,
    title: "Babosas_de_mar_(Hypselodoris_pulchella),_islas_Ad_Dimaniyat,_Omán,_2024-08-14,_DD_73.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Millepora complanata': {
    image: require('../../assets/reference/millepora-complanata-view-1.jpg'), ratio: 500/362,
    title: "Millepora_complanata_y_Chromis_multilineata.jpg", author: "Paul Asman y Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paguristes eremita': {
    image: require('../../assets/reference/paguristes-eremita-view-1.jpg'), ratio: 500/375,
    title: "Paguristes_eremita_-_Julien_Renoult_-_4907959.jpeg", author: "Julien Renoult",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Aplysia punctata': {
    image: require('../../assets/reference/aplysia-punctata-view-1.jpg'), ratio: 500/311,
    title: "Aplysia_punctata,_Hierro_(cropped).jpg", author: "Philippe Guillaume",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paracheirodon axelrodi': {
    image: require('../../assets/reference/paracheirodon-axelrodi-view-1.jpg'), ratio: 500/395,
    title: "Cardinal_Paracheirodon_axelrodi_(3).jpg", author: "CHUCAO",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Nymphaea lotus': {
    image: require('../../assets/reference/nymphaea-lotus-view-1.jpg'), ratio: 500/391,
    title: "Nymphaea_lotus1XMATT.jpg", author: "xmatt",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Phyllidia willani': {
    image: require('../../assets/reference/phyllidia-willani-view-1.jpg'), ratio: 500/349,
    title: "Phyllidia_willani_Nudibranch_by_Nick_Hobgood.jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Calcinus laurentae': {
    image: require('../../assets/reference/calcinus-laurentae-view-1.jpg'), ratio: 500/500,
    title: "Calcinus_laurentae.jpg", author: "Randall Spangler",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Calcinus revi': {
    image: require('../../assets/reference/calcinus-revi-view-1.jpg'), ratio: 500/375,
    title: "Calcinus_revi_-_Cricket_Raspet_-_180892017.jpeg", author: "Cricket Raspet",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Sabellastarte magnifica': {
    image: require('../../assets/reference/sabellastarte-magnifica-view-1.jpg'), ratio: 500/380,
    title: "Sabellastarte_magnifica,_Photo_604165278.jpg", author: "cjziems",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chromodoris quadricolor': {
    image: require('../../assets/reference/chromodoris-quadricolor-view-1.jpg'), ratio: 500/667,
    title: "Chromodoris_quadricolor2.JPG", author: "I, Photo2222",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Porites astreoides': {
    image: require('../../assets/reference/porites-astreoides-view-1.jpg'), ratio: 500/510,
    title: "Musrard_hill_coral_(Porites_astreoides).jpg", author: "Ronavni",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Proserpinaca palustris': {
    image: require('../../assets/reference/proserpinaca-palustris-view-1.jpg'), ratio: 500/375,
    title: "Proserpinaca_palustris_005.jpg", author: "Rudi77",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Stenorhynchus seticornis': {
    image: require('../../assets/reference/stenorhynchus-seticornis-view-1.jpg'), ratio: 500/500,
    title: "Cangrejo_araña_(Stenorhynchus_seticornis),_franja_marina_Teno-Rasca,_Tenerife,_España,_2022-01-05,_DD_95.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Scartella cristata': {
    image: require('../../assets/reference/scartella-cristata-view-1.jpg'), ratio: 500/667,
    title: "Scartella_cristata_388642812.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chromodoris michaeli': {
    image: require('../../assets/reference/chromodoris-michaeli-view-1.jpg'), ratio: 500/374,
    title: "Chromodorididae_-_Chromodoris_michaeli.jpg", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hypselodoris maritima': {
    image: require('../../assets/reference/hypselodoris-maritima-view-1.jpg'), ratio: 500/333,
    title: "Hypselodoris_maritima_(Chromodoris_maritima).jpg", author: "Eugene Lim",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Actinia bermudensis': {
    image: require('../../assets/reference/actinia-bermudensis-view-1.jpg'), ratio: 500/386,
    title: "Actinia_bermudensis_244275448.jpeg", author: "Thomas Irvine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cerithium crassilabrum': {
    image: require('../../assets/reference/cerithium-crassilabrum-view-1.jpg'), ratio: 500/375,
    title: "Cerithium_crassilabrum_-_Andrew_Deacon_-_15611267.jpeg", author: "Andrew Deacon",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Fromia nodosa': {
    image: require('../../assets/reference/fromia-nodosa-view-1.jpg'), ratio: 500/376,
    title: "Fromia_nodosa.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Zebrasoma gemmatum': {
    image: require('../../assets/reference/zebrasoma-gemmatum-view-1.jpg'), ratio: 500/276,
    title: "Zebrasoma_gemmatum.jpg", author: "zsispeo",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Valenciennea puellaris': {
    image: require('../../assets/reference/valenciennea-puellaris-view-1.jpg'), ratio: 500/300,
    title: "Maiden_Goby_(Valenciennea_puellaris)_(8458457380).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Hypselodoris emma': {
    image: require('../../assets/reference/hypselodoris-emma-view-1.jpg'), ratio: 500/500,
    title: "Babosa_de_mar_(Hypselodoris_emma),_Anilao,_Filipinas,_2023-08-23,_DD_77-78_FS.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Actinia tenebrosa': {
    image: require('../../assets/reference/actinia-tenebrosa-view-1.jpg'), ratio: 500/375,
    title: "Actinia_tenebrosa_(Waratah_anemone).jpg", author: "John Turnbull",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Euphyllia yaeyamaensis': {
    image: require('../../assets/reference/euphyllia-yaeyamaensis-view-1.jpg'), ratio: 500/667,
    title: "Euphyllia_yaeyamaensis.jpg", author: "Laszlo",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heniochus diphreutes': {
    image: require('../../assets/reference/heniochus-diphreutes-view-1.jpg'), ratio: 500/375,
    title: "Heniochus_diphreutes_Maldives.JPG", author: "Ahmed Abdul Rahman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hippocampus erectus': {
    image: require('../../assets/reference/hippocampus-erectus-view-1.jpg'), ratio: 500/344,
    title: "Hippocampus_erectus,_juvenil.jpg", author: "MattSullivan",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Forcipiger flavissimus': {
    image: require('../../assets/reference/forcipiger-flavissimus-view-1.jpg'), ratio: 500/374,
    title: "Forcipiger_flavissimus_Maldives.JPG", author: "Ahmed Abdul Rahman for MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hottonia palustris': {
    image: require('../../assets/reference/hottonia-palustris-view-1.jpg'), ratio: 500/375,
    title: "Hottonia_palustris_MS_2484.JPG", author: "Marco Schmidt",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Macropharyngodon bipartitus': {
    image: require('../../assets/reference/macropharyngodon-bipartitus-view-1.jpg'), ratio: 500/404,
    title: "Macropharyngodon_bipartitus.jpg", author: "jon hanson from london, UK",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Lamprologus ocellatus': {
    image: require('../../assets/reference/lamprologus-ocellatus-view-1.jpg'), ratio: 500/282,
    title: "Neolamprologus_ocellatus_gold_-_Aqua_Porte_doree_01.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Nimbochromis venustus': {
    image: require('../../assets/reference/nimbochromis-venustus-view-1.jpg'), ratio: 500/333,
    title: "Nimbochromis_venustus_-_Zoo_Frankfurt_1.jpg", author: "Jutta234",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Phractocephalus hemioliopterus': {
    image: require('../../assets/reference/phractocephalus-hemioliopterus-view-1.jpg'), ratio: 500/243,
    title: "Phractocephalus_hemioliopterus_2012_G1.jpg", author: "George Chernilevsky",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Tubipora musica': {
    image: require('../../assets/reference/tubipora-musica-view-1.jpg'), ratio: 500/375,
    title: "Tubipora_musica_Mayotte.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora retusa': {
    image: require('../../assets/reference/acropora-retusa-view-1.jpg'), ratio: 500/375,
    title: "Acropora_retusa_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Echinothrix calamaris': {
    image: require('../../assets/reference/echinothrix-calamaris-view-1.jpg'), ratio: 500/332,
    title: "Echinothrix_calamaris.JPG", author: "François Michonneau",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Astropecten polyacanthus': {
    image: require('../../assets/reference/astropecten-polyacanthus-view-1.jpg'), ratio: 500/333,
    title: "Astropecten_polyacanthus_-_daan_hoffmann_-_60688183.jpeg", author: "daan_hoffmann",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Lambis scorpius': {
    image: require('../../assets/reference/lambis-scorpius-view-1.jpg'), ratio: 500/375,
    title: "Lambis_scorpius.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Haliotis australis': {
    image: require('../../assets/reference/haliotis-australis-view-1.jpg'), ratio: 500/375,
    title: "Haliotis_australis.jpg", author: "Luca Davenport-Thomas",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Aplysia fasciata': {
    image: require('../../assets/reference/aplysia-fasciata-view-1.jpg'), ratio: 500/667,
    title: "Aplysia_fasciata,_nadando.jpg", author: "Dimitris Siskopoulos",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Echinometra lucunter': {
    image: require('../../assets/reference/echinometra-lucunter-view-1.jpg'), ratio: 500/375,
    title: "Echinometra_lucunter.jpg", author: "© Hans Hillewaert",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Calcinus seurati': {
    image: require('../../assets/reference/calcinus-seurati-view-1.jpg'), ratio: 500/375,
    title: "Calcinus_seurati-crawling.jpg", author: "Peterwchen",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ancylomenes magnificus': {
    image: require('../../assets/reference/ancylomenes-magnificus-view-1.jpg'), ratio: 500/300,
    title: "Magnificent_Partner_Shrimp_(Ancylomenes_magnificus)_(8466073814).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Chromodoris lineolata': {
    image: require('../../assets/reference/chromodoris-lineolata-view-1.jpg'), ratio: 500/337,
    title: "Chromodoris_lineolata-3.jpg", author: "Bernard Picton",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pocillopora verrucosa': {
    image: require('../../assets/reference/pocillopora-verrucosa-view-1.jpg'), ratio: 500/333,
    title: "Coral_(Pocillopora_verrucosa),_mar_Rojo,_Egipto,_2023-04-15,_DD_103.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holothuria cinerascens': {
    image: require('../../assets/reference/holothuria-cinerascens-view-1.jpg'), ratio: 500/380,
    title: "Holothuria_cinerascens_Réunion.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chromodoris aspersa': {
    image: require('../../assets/reference/chromodoris-aspersa-view-1.jpg'), ratio: 500/375,
    title: "Nudibranch_-_Chromodoris_aspersa_6.jpg", author: "Chad Ordelheide",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora hoeksemai': {
    image: require('../../assets/reference/acropora-hoeksemai-view-1.jpg'), ratio: 500/375,
    title: "Acropora_hoeksemai_-_Debra_Baker_-_620019727.jpeg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hypselodoris carnea': {
    image: require('../../assets/reference/hypselodoris-carnea-view-1.jpg'), ratio: 500/334,
    title: "Hypselodoris_carnea_99168735.jpg", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holothuria scabra': {
    image: require('../../assets/reference/holothuria-scabra-view-1.jpg'), ratio: 500/368,
    title: "Garlic_bread_sea_cucumber_(Holothuria_scabra).jpg", author: "Ria Tan from singapore",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Acropora aspera': {
    image: require('../../assets/reference/acropora-aspera-view-1.jpg'), ratio: 500/375,
    title: "Acropora_aspera.JPG", author: "Michelle Jonker",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Aplysia sydneyensis': {
    image: require('../../assets/reference/aplysia-sydneyensis-view-1.jpg'), ratio: 500/328,
    title: "Aplysia_sydneyensis_001.jpg", author: "Niki Hubbard",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Neogonodactylus oerstedii': {
    image: require('../../assets/reference/neogonodactylus-oerstedii-view-1.jpg'), ratio: 500/375,
    title: "Neogonodactylus_oerstedii_-_Turner_Brockman_-_560164149.jpeg", author: "Turner Brockman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aplysia depilans': {
    image: require('../../assets/reference/aplysia-depilans-view-1.jpg'), ratio: 500/376,
    title: "Aplysia_depilans02.jpg", author: "Jeffdelonge",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora palmerae': {
    image: require('../../assets/reference/acropora-palmerae-view-1.jpg'), ratio: 500/375,
    title: "Acropora_palmerae.JPG", author: "Michelle Jonker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora hemprichii': {
    image: require('../../assets/reference/acropora-hemprichii-view-1.jpg'), ratio: 500/500,
    title: "Coral_(Acropora_hemprichii),_Ras_Katy,_Sharm_el-Sheij,_Egipto,_2022-03-26,_DD_87.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chindongo demasoni': {
    image: require('../../assets/reference/chindongo-demasoni-view-1.jpg'), ratio: 500/489,
    title: "Pseudotropheus_demasoni.jpg", author: "lee Nachtigal",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Labidochromis joanjohnsonae': {
    image: require('../../assets/reference/labidochromis-joanjohnsonae-view-1.jpg'), ratio: 500/419,
    title: "Melanochromis_joanjohnsonae.jpg", author: "Riftreef at English Wikipedia",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Megalamphodus bentosi': {
    image: require('../../assets/reference/megalamphodus-bentosi-view-1.jpg'), ratio: 500/328,
    title: "Schmucksalmler_Hyphessobrycon_bentosi.jpg", author: "Holger Krisp",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Brochis haraldschultzi': {
    image: require('../../assets/reference/brochis-haraldschultzi-view-1.jpg'), ratio: 500/303,
    title: "Corydoras_haraldschultzi_aquarium.jpg", author: "Mummymonkey at English Wikipedia",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Bryconalestes longipinnis': {
    image: require('../../assets/reference/bryconalestes-longipinnis-view-1.jpg'), ratio: 500/313,
    title: "Langflossensalmler_Brycinus_longipinnis_Tierpark_Hellabrunn-2.jpg", author: "Rufus46",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Brochis agassizii': {
    image: require('../../assets/reference/brochis-agassizii-view-1.jpg'), ratio: 500/375,
    title: "Callichthyidae_Corydoras_agassizii_1.jpg", author: "NasserHalaweh",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chanda ranga': {
    image: require('../../assets/reference/chanda-ranga-view-1.jpg'), ratio: 500/500,
    title: "Parambassis_ranga_2.jpg", author: "opencage",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Chanda pulcinella': {
    image: require('../../assets/reference/chanda-pulcinella-view-1.jpg'), ratio: 500/375,
    title: "Parambassis_pulcinella_(01).jpg", author: "Puchatech K.",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chromis cyaneus': {
    image: require('../../assets/reference/chromis-cyaneus-view-1.jpg'), ratio: 500/333,
    title: "Pomacéntrido_(Azurina_cyanea),_San_Pedro,_Belice,_2025-12-17,_DD_30.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Equetus acuminatus': {
    image: require('../../assets/reference/equetus-acuminatus-view-1.jpg'), ratio: 500/295,
    title: "Pareques_acuminatus.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hoplisoma atropersonatum': {
    image: require('../../assets/reference/hoplisoma-atropersonatum-view-1.jpg'), ratio: 500/375,
    title: "Corydoras_Atropersonatus.jpg", author: "MaurizioCorydoras",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hoplisoma julii': {
    image: require('../../assets/reference/hoplisoma-julii-view-1.jpg'), ratio: 500/343,
    title: "Juliipanzerwels_(Corydoras_Julii)_im_Aquarium.jpg", author: "Merlin Senger",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Neopetrolisthes ohshimai': {
    image: require('../../assets/reference/neopetrolisthes-ohshimai-view-1.jpg'), ratio: 500/333,
    title: "Cangrejo_porcelana_(Neopetrolisthes_maculatus),_Anilao,_Filipinas,_2023-08-22,_DD_217-218_FS.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Osteogaster eques': {
    image: require('../../assets/reference/osteogaster-eques-view-1.jpg'), ratio: 500/346,
    title: "Corydoras_eques.jpg", author: "Memelukas",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pictichromis diadema': {
    image: require('../../assets/reference/pictichromis-diadema-view-1.jpg'), ratio: 500/375,
    title: "Pseudochromis_Diadema_Larry.JPG", author: "Mrbrefast",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Paraglyphidodon oxyodon': {
    image: require('../../assets/reference/paraglyphidodon-oxyodon-view-1.jpg'), ratio: 500/375,
    title: "Neoglyphidodon_oxyodon.001_-_Aquarium_Finisterrae.jpg", author: "Drow male",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Favia speciosa': {
    image: require('../../assets/reference/favia-speciosa-view-1.jpg'), ratio: 500/375,
    title: "Dipsastraea_speciosa_à_confirmer.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthastrea hemprichii': {
    image: require('../../assets/reference/acanthastrea-hemprichii-primary.jpg'), ratio: 500/667,
    title: "Acanthastrea_hemprichii.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthemblemaria spinosa': {
    image: require('../../assets/reference/acanthemblemaria-spinosa-primary.jpg'), ratio: 500/667,
    title: "Acanthemblemaria_spinosa_(Spiny_Headed_Blenny).jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus dussumieri': {
    image: require('../../assets/reference/acanthurus-dussumieri-primary.jpg'), ratio: 500/317,
    title: "Acanthurus_dussumieri_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus guttatus': {
    image: require('../../assets/reference/acanthurus-guttatus-primary.jpg'), ratio: 500/375,
    title: "Acanthurus_guttatus.JPG", author: "NicoDesSables",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus nigricans': {
    image: require('../../assets/reference/acanthurus-nigricans-primary.jpg'), ratio: 500/362,
    title: "Acanthurus_nigricans.jpg", author: "R. Stuart-Smith",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acanthurus nigroris': {
    image: require('../../assets/reference/acanthurus-nigroris-primary.jpg'), ratio: 500/333,
    title: "Acanthurus_nigroris_415087568.jpg", author: "cello caruso-turiello",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora abrotanoides': {
    image: require('../../assets/reference/acropora-abrotanoides-primary.jpg'), ratio: 500/363,
    title: "Acropora_abrotanoides_Réunion.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora acuminata': {
    image: require('../../assets/reference/acropora-acuminata-primary.jpg'), ratio: 500/375,
    title: "Acropora_acuminata,_Masig.jpg", author: "Kate Osborne",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acropora branchi': {
    image: require('../../assets/reference/acropora-branchi-primary.jpg'), ratio: 500/375,
    title: "Acropora_branchi.jpg", author: "David Obura",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acropora cervicornis': {
    image: require('../../assets/reference/acropora-cervicornis-primary.jpg'), ratio: 500/376,
    title: "Acropora_cervicornis_(Staghorn_Coral_-_Haiti).jpg", author: "Nhobgood (talk · contribs) Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora clathrata': {
    image: require('../../assets/reference/acropora-clathrata-primary.jpg'), ratio: 500/375,
    title: "Acropora_clathrata_Macro_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora divaricata': {
    image: require('../../assets/reference/acropora-divaricata-primary.jpg'), ratio: 500/375,
    title: "Acropora_divaricata.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora donei': {
    image: require('../../assets/reference/acropora-donei-primary.jpg'), ratio: 500/375,
    title: "Acropora_donei,_coralitos.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora elseyi': {
    image: require('../../assets/reference/acropora-elseyi-primary.jpg'), ratio: 500/375,
    title: "Acropora_elseyi.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora glauca': {
    image: require('../../assets/reference/acropora-glauca-primary.jpg'), ratio: 500/375,
    title: "Acropora_glauca,_Poruma.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora longicyathus': {
    image: require('../../assets/reference/acropora-longicyathus-primary.jpg'), ratio: 500/375,
    title: "Acropora_longicyathus.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora loripes': {
    image: require('../../assets/reference/acropora-loripes-primary.jpg'), ratio: 500/375,
    title: "Acropora_loripes_Macro_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora microphthalma': {
    image: require('../../assets/reference/acropora-microphthalma-primary.jpg'), ratio: 500/375,
    title: "Acropora_microphthalma.jpg", author: "Kate Osborne",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora prolifera': {
    image: require('../../assets/reference/acropora-prolifera-primary.jpg'), ratio: 500/334,
    title: "Acropora_prolifera_447032404.jpg", author: "Vicencio de la Cruz-Francisco",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora pulchra': {
    image: require('../../assets/reference/acropora-pulchra-primary.jpg'), ratio: 500/375,
    title: "Acropora_pulchra,_Isla_Mer.JPG", author: "Paul Muir",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acropora sarmentosa': {
    image: require('../../assets/reference/acropora-sarmentosa-primary.jpg'), ratio: 500/375,
    title: "Acropora_sarmentosa_Macro.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora selago': {
    image: require('../../assets/reference/acropora-selago-primary.jpg'), ratio: 500/323,
    title: "Acropora_selago.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora solitaryensis': {
    image: require('../../assets/reference/acropora-solitaryensis-primary.jpg'), ratio: 500/375,
    title: "Acropora_solitaryensis_120708445.jpg", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora squarrosa': {
    image: require('../../assets/reference/acropora-squarrosa-primary.jpg'), ratio: 500/375,
    title: "Acropora_squarrosa_Macro_Maldives.JPG", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora subulata': {
    image: require('../../assets/reference/acropora-subulata-primary.jpg'), ratio: 500/375,
    title: "Acropora_subulata,_Masig.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acropora yongei': {
    image: require('../../assets/reference/acropora-yongei-primary.jpg'), ratio: 500/375,
    title: "Acropora_yongei,_coralitos.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Actinia cari': {
    image: require('../../assets/reference/actinia-cari-primary.jpg'), ratio: 500/375,
    title: "Actinia_cari_in_Macari_(Trapani,_Sicilia).jpg", author: "Giovanni Ciccarello",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aegagropila linnaei': {
    image: require('../../assets/reference/aegagropila-linnaei-primary.jpg'), ratio: 500/375,
    title: "Aegagropila_linnaei_var._Yamanakaensis.JPG", author: "Sakaori (talk)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Alternanthera reineckii': {
    image: require('../../assets/reference/alternanthera-reineckii-primary.jpg'), ratio: 500/357,
    title: "Alternanthera_reineckii_'Liliacina'_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Alveopora spongiosa': {
    image: require('../../assets/reference/alveopora-spongiosa-primary.jpg'), ratio: 500/375,
    title: "Alveopora_spongiosa.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Amblyeleotris guttata': {
    image: require('../../assets/reference/amblyeleotris-guttata-primary.jpg'), ratio: 500/537,
    title: "Amblyeleotris_guttata-Orange_Spotted_Goby.jpg", author: "Sushi Girl1995",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amblygobius phalaena': {
    image: require('../../assets/reference/amblygobius-phalaena-primary.jpg'), ratio: 500/416,
    title: "Amblygobius_phalaena.jpg", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Amblystegium serpens': {
    image: require('../../assets/reference/amblystegium-serpens-primary.jpg'), ratio: 500/334,
    title: "Amblystegium_serpens_(ca,_160610-470651)_2868.JPG", author: "HermannSchachner",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Ancylomenes pedersoni': {
    image: require('../../assets/reference/ancylomenes-pedersoni-primary.jpg'), ratio: 500/667,
    title: "Ancylomenes_pedersoni_325260124.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Anomalochromis thomasi': {
    image: require('../../assets/reference/anomalochromis-thomasi-primary.jpg'), ratio: 500/334,
    title: "Anomalochromis_thomasi_A.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Anostomus anostomus': {
    image: require('../../assets/reference/anostomus-anostomus-primary.jpg'), ratio: 500/338,
    title: "Anostomus_anostomus_-_Zoo_Frankfurt.jpg", author: "Jutta234",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Anubias barteri': {
    image: require('../../assets/reference/anubias-barteri-primary.jpg'), ratio: 500/750,
    title: "Anubias_barteri_var._glabra-Jardin_botanique_de_Berlin_(1).jpg", author: "Ji-Elle",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Apogon maculatus': {
    image: require('../../assets/reference/apogon-maculatus-primary.jpg'), ratio: 500/375,
    title: "Apogon_maculatus_244066222.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Apolemichthys xanthopunctatus': {
    image: require('../../assets/reference/apolemichthys-xanthopunctatus-primary.jpg'), ratio: 500/486,
    title: "Apolemichthys_xanthopunctatus_341236143.jpg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Apolemichthys xanthurus': {
    image: require('../../assets/reference/apolemichthys-xanthurus-primary.jpg'), ratio: 500/375,
    title: "Apolemichthys_xanthurus_Maldives.jpg", author: "Ahmed Abdul Rahman for MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aponogeton madagascariensis': {
    image: require('../../assets/reference/aponogeton-madagascariensis-primary.jpg'), ratio: 500/375,
    title: "Aponogeton_madagascariensis_in_aquarium.jpg", author: "Laila_",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Arnoldichthys spilopterus': {
    image: require('../../assets/reference/arnoldichthys-spilopterus-primary.jpg'), ratio: 500/333,
    title: "Arnoldichthys_spilopterus_B.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Atelomycterus marmoratus': {
    image: require('../../assets/reference/atelomycterus-marmoratus-primary.jpg'), ratio: 500/472,
    title: "Atelomycterus_marmoratus_1.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Aulonocara baenschi': {
    image: require('../../assets/reference/aulonocara-baenschi-primary.jpg'), ratio: 500/353,
    title: "Aulonocara_baenschi_20241123.jpg", author: "Rjcastillo",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Aulonocara jacobfreibergi': {
    image: require('../../assets/reference/aulonocara-jacobfreibergi-primary.jpg'), ratio: 500/447,
    title: "Aulonocara_jacobfreibergi_eureka_red.jpg", author: "Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Axelrodia riesei': {
    image: require('../../assets/reference/axelrodia-riesei-primary.jpg'), ratio: 500/306,
    title: "Pfeffersalmler_Axelrodia_riesei_(16467043916).jpg", author: "Thomas Siems",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Azolla filiculoides': {
    image: require('../../assets/reference/azolla-filiculoides-primary.jpg'), ratio: 500/401,
    title: "Azolla_filiculoides_-_Flickr_-_Kevin_Thiele.jpg", author: "Kevin Thiele from Perth, Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Bodianus diana': {
    image: require('../../assets/reference/bodianus-diana-primary.jpg'), ratio: 500/334,
    title: "Bodianus_diana_29987118.jpg", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Bolbitis heudelotii': {
    image: require('../../assets/reference/bolbitis-heudelotii-primary.jpg'), ratio: 500/333,
    title: "Bolbitis_heudelotii_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Botia striata': {
    image: require('../../assets/reference/botia-striata-primary.jpg'), ratio: 500/313,
    title: "Botia_striata.jpg", author: "Lerdsuwa",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Brachygobius doriae': {
    image: require('../../assets/reference/brachygobius-doriae-primary.jpg'), ratio: 500/333,
    title: "Brachygobius_doriae.jpg", author: "Dirk Godlinski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cabomba caroliniana': {
    image: require('../../assets/reference/cabomba-caroliniana-primary.jpg'), ratio: 500/314,
    title: "Cabomba_caroliniana_5447113.jpg", author: "Leslie J. Mehrhoff, University of Connecticut, Bugwood.org",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Camposcia retusa': {
    image: require('../../assets/reference/camposcia-retusa-primary.jpg'), ratio: 500/405,
    title: "Le_crabe_décorateur_Camposcia_retusa.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Canthigaster jactator': {
    image: require('../../assets/reference/canthigaster-jactator-primary.jpg'), ratio: 500/333,
    title: "Canthigaster_jactator_343603544.jpg", author: "cello",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Canthigaster papua': {
    image: require('../../assets/reference/canthigaster-papua-primary.jpg'), ratio: 500/375,
    title: "Papuan_toby_(Canthigaster_papua)_(36673058070).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Canthigaster rostrata': {
    image: require('../../assets/reference/canthigaster-rostrata-primary.jpg'), ratio: 500/400,
    title: "Canthigaster_rostrata_2.jpg", author: "Barry Peters`",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Carinotetraodon travancoricus': {
    image: require('../../assets/reference/carinotetraodon-travancoricus-primary.jpg'), ratio: 500/333,
    title: "Carinotetraodon_travancoricus_1.JPG", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Centropyge eibli': {
    image: require('../../assets/reference/centropyge-eibli-primary.jpg'), ratio: 500/352,
    title: "Centropyge_eibli_(Klausewitz,_1963).jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ceratopteris cornuta': {
    image: require('../../assets/reference/ceratopteris-cornuta-primary.jpg'), ratio: 500/380,
    title: "Ceratopteris_cornuta_emerse_thin.jpg", author: "Carlosar",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ceratopteris thalictroides': {
    image: require('../../assets/reference/ceratopteris-thalictroides-primary.jpg'), ratio: 500/375,
    title: "Ceratopteris_thalictroides-1-bsi-yercaud-salem-India.jpg", author: "Yercaud-elango",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon mertensii': {
    image: require('../../assets/reference/chaetodon-mertensii-primary.jpg'), ratio: 500/375,
    title: "Chaetodon_mertensii_Kasai.jpg", author: "Totti",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chaetodon miliaris': {
    image: require('../../assets/reference/chaetodon-miliaris-primary.jpg'), ratio: 500/333,
    title: "Chaetodon_miliaris_343604213.jpg", author: "cello",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Channa bleheri': {
    image: require('../../assets/reference/channa-bleheri-primary.jpg'), ratio: 500/381,
    title: "Channa_bleheri.jpg", author: "Mirko Hartig",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Choerodon fasciatus': {
    image: require('../../assets/reference/choerodon-fasciatus-primary.jpg'), ratio: 500/408,
    title: "Choerodon_fasciatus.jpg", author: "Leonard Low from Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chromidotilapia guntheri': {
    image: require('../../assets/reference/chromidotilapia-guntheri-primary.jpg'), ratio: 500/282,
    title: "Chromidotilapia_guntheri_-_AquaPorteDoree_02.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromis opercularis': {
    image: require('../../assets/reference/chromis-opercularis-primary.jpg'), ratio: 500/333,
    title: "Pomacéntridos_(Chromis_opercularis),_Zanzíbar,_Tanzania,_2024-05-31,_DD_65.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromis xanthura': {
    image: require('../../assets/reference/chromis-xanthura-primary.jpg'), ratio: 500/375,
    title: "Paletail_chromis_(Chromis_xanthura)_(39851326043).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chrysiptera hemicyanea': {
    image: require('../../assets/reference/chrysiptera-hemicyanea-primary.jpg'), ratio: 500/333,
    title: "Chrysiptera_hemicyanea_1.jpg", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chrysiptera springeri': {
    image: require('../../assets/reference/chrysiptera-springeri-primary.jpg'), ratio: 500/375,
    title: "Springer's_damsel_(Chrysiptera_springeri)_(39851325963).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chrysiptera taupou': {
    image: require('../../assets/reference/chrysiptera-taupou-primary.jpg'), ratio: 500/333,
    title: "South_seas_devil_Chrysiptera_taupou_(7568518844).jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ciliopagurus strigatus': {
    image: require('../../assets/reference/ciliopagurus-strigatus-primary.jpg'), ratio: 500/333,
    title: "Ciliopagurus_strigatus.jpg", author: "User:Haplochromis",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Cirrhilabrus flavidorsalis': {
    image: require('../../assets/reference/cirrhilabrus-flavidorsalis-primary.jpg'), ratio: 500/398,
    title: "Cirrhilabrus_flavidorsalis.jpg", author: "EVRARD Pierre-Paul",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cirrhilabrus lubbocki': {
    image: require('../../assets/reference/cirrhilabrus-lubbocki-primary.jpg'), ratio: 500/320,
    title: "Labre_de_Lubbock_(Cirrhilabrus_lubbocki).jpg", author: "Pascal Carré",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cirrhilabrus solorensis': {
    image: require('../../assets/reference/cirrhilabrus-solorensis-primary.jpg'), ratio: 500/498,
    title: "Cirrhilabrus_solorensis_332727275.jpg", author: "desertnaturalist",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cleidopus gloriamaris': {
    image: require('../../assets/reference/cleidopus-gloriamaris-primary.jpg'), ratio: 500/667,
    title: "Cleidopus_gloriamaris_sydney.jpg", author: "Ben Sutherland from Forest Hill, London, European Union",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Congrogadus subducens': {
    image: require('../../assets/reference/congrogadus-subducens-primary.jpg'), ratio: 500/368,
    title: "Congrogadus_subducens.jpg", author: "Patterson, Robert C.",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cirrhilabrus cyanopleura': {
    image: require('../../assets/reference/cirrhilabrus-cyanopleura-primary.jpg'), ratio: 500/302,
    title: "Bluehead_Fairy_Wrasse_–_Cirrhilabrus_cyanopleura.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Copadichromis borleyi': {
    image: require('../../assets/reference/copadichromis-borleyi-primary.jpg'), ratio: 500/333,
    title: "Copadichromis_borleyi_lake_Malawi_African_Cichlid.jpg", author: "Ed Schipul",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Cryptocoryne beckettii': {
    image: require('../../assets/reference/cryptocoryne-beckettii-primary.jpg'), ratio: 500/325,
    title: "Cryptocoryne_beckettii_kz1.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cryptocoryne crispatula': {
    image: require('../../assets/reference/cryptocoryne-crispatula-primary.jpg'), ratio: 500/375,
    title: "Cryptocoryne_crispatula_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ctenochaetus hawaiiensis': {
    image: require('../../assets/reference/ctenochaetus-hawaiiensis-primary.jpg'), ratio: 500/347,
    title: "Ctenochaetus_hawaiiensis.jpg", author: "Bruce Carlson",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Ctenogobiops tangaroai': {
    image: require('../../assets/reference/ctenogobiops-tangaroai-primary.jpg'), ratio: 500/356,
    title: "Ctenogobiops_tangaroai.JPG", author: "Jens Petersen",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Ctenopoma acutirostre': {
    image: require('../../assets/reference/ctenopoma-acutirostre-primary.jpg'), ratio: 500/351,
    title: "Ctenopoma_acutirostre_2.JPG", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Culaea inconstans': {
    image: require('../../assets/reference/culaea-inconstans-primary.jpg'), ratio: 500/314,
    title: "Culaea_inconstans.jpg", author: "Terrapin83",
    license: 'CC BY 2.5', terms: 'https://creativecommons.org/licenses/by/2.5',
  },
  'Cyperus helferi': {
    image: require('../../assets/reference/cyperus-helferi-primary.jpg'), ratio: 500/750,
    title: "Cyperus_helferi_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cyphastrea decadia': {
    image: require('../../assets/reference/cyphastrea-decadia-primary.jpg'), ratio: 500/281,
    title: "Cyphastrea_decadia.JPG", author: "Kerryn Johns",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cyphastrea microphthalma': {
    image: require('../../assets/reference/cyphastrea-microphthalma-primary.jpg'), ratio: 500/375,
    title: "Cyphastrea_microphthalma.JPG", author: "Paul Muir",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cypho purpurascens': {
    image: require('../../assets/reference/cypho-purpurascens-primary.jpg'), ratio: 500/316,
    title: "Cypho_purpurascens_116869285.jpg", author: "jeyre",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cyprichromis leptosoma': {
    image: require('../../assets/reference/cyprichromis-leptosoma-primary.jpg'), ratio: 500/375,
    title: "Cyprichromis_leptosoma_(Wroclaw_zoo)-1.JPG", author: "Guérin Nicolas (messages)",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dascyllus trimaculatus': {
    image: require('../../assets/reference/dascyllus-trimaculatus-primary.jpg'), ratio: 500/528,
    title: "Cryptodendrum_adhaesivum,_Dascyllus_trimaculatus_y_Thor_amboinensis.jpg", author: "Tim Sheerman-Chase",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Didiplis diandra': {
    image: require('../../assets/reference/didiplis-diandra-primary.jpg'), ratio: 500/375,
    title: "Didiplis_diandra_79573060.jpg", author: "jim_keesling",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Dolabella auricularia': {
    image: require('../../assets/reference/dolabella-auricularia-primary.jpg'), ratio: 500/391,
    title: "Dolabella_auricularia_tatunamig01.jpg", author: "keisotyo",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Echinaster echinophorus': {
    image: require('../../assets/reference/echinaster-echinophorus-primary.jpg'), ratio: 500/466,
    title: "Echinaster_echinophorus.jpg", author: "Sesamehoneytart",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Echinodorus grisebachii': {
    image: require('../../assets/reference/echinodorus-grisebachii-primary.jpg'), ratio: 500/750,
    title: "Echinodorus_grisebachii_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ecsenius namiyei': {
    image: require('../../assets/reference/ecsenius-namiyei-primary.jpg'), ratio: 500/375,
    title: "Black_combtooth-blenny_(Ecsenius_namiyei).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Eleocharis parvula': {
    image: require('../../assets/reference/eleocharis-parvula-primary.jpg'), ratio: 500/375,
    title: "Eleocharis_parvula_2015.08.22_-_andrey_zharkikh.jpg", author: "Andrey Zharkikh from Salt Lake City, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Epinephelus summana': {
    image: require('../../assets/reference/epinephelus-summana-primary.jpg'), ratio: 500/331,
    title: "Epinephelus_summana_at_El_Gouna_Aquarium_by_Hatem_Moushir_2.JPG", author: "Hatem Moushir",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Epiplatys dageti': {
    image: require('../../assets/reference/epiplatys-dageti-primary.jpg'), ratio: 500/333,
    title: "Kabrozubka_dagetova_-_epiplatys_dageti.jpg", author: "Mattus1990",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Eriocaulon cinereum': {
    image: require('../../assets/reference/eriocaulon-cinereum-primary.jpg'), ratio: 500/334,
    title: "Eriocaulon_cinereum_(1).JPG_-_Photo_by_V_C_Balakrishnan.jpg", author: "V C Balakrishnan",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fundulopanchax sjostedti': {
    image: require('../../assets/reference/fundulopanchax-sjostedti-primary.jpg'), ratio: 500/391,
    title: "Fundulopanchax_sjostedti_'Red_dwarf'.jpg", author: "Tommy Kronkvist",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Genicanthus semifasciatus': {
    image: require('../../assets/reference/genicanthus-semifasciatus-primary.jpg'), ratio: 500/375,
    title: "Genicanthus_semifasciatus_male.jpg", author: "User:Izuzuki",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Gnathonemus petersii': {
    image: require('../../assets/reference/gnathonemus-petersii-primary.jpg'), ratio: 500/375,
    title: "Gnathonemus_petersii_-_Zoo_Frankfurt.jpg", author: "Jutta234",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Gramma melacara': {
    image: require('../../assets/reference/gramma-melacara-primary.jpg'), ratio: 500/375,
    title: "Grammatidae_-_Gramma_melacara.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Helanthium bolivianum': {
    image: require('../../assets/reference/helanthium-bolivianum-primary.jpg'), ratio: 500/667,
    title: "Helanthium_bolivianum_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heteranthera zosterifolia': {
    image: require('../../assets/reference/heteranthera-zosterifolia-primary.jpg'), ratio: 500/357,
    title: "Heteranthera_zosterifolia_kz1.JPG", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hygrophila pinnatifida': {
    image: require('../../assets/reference/hygrophila-pinnatifida-primary.jpg'), ratio: 500/357,
    title: "Hygrophila_pinnatifida_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hygrophila polysperma': {
    image: require('../../assets/reference/hygrophila-polysperma-primary.jpg'), ratio: 500/375,
    title: "Hygrophila_polysperma_Rosa_Blattadern.jpg", author: "AquariaNR",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hyphessobrycon flammeus': {
    image: require('../../assets/reference/hyphessobrycon-flammeus-primary.jpg'), ratio: 500/898,
    title: "Hyphessobrycon_flammeus_1.jpg", author: "Graf zu Pappenheim",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Iriatherina werneri': {
    image: require('../../assets/reference/iriatherina-werneri-primary.jpg'), ratio: 500/333,
    title: "Iriatherina_werneri.jpg", author: "NRJMelvinT",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Jordanella floridae': {
    image: require('../../assets/reference/jordanella-floridae-primary.jpg'), ratio: 500/443,
    title: "Jordanella_floridae_182122551.jpg", author: "nat_t",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Koumansetta hectori': {
    image: require('../../assets/reference/koumansetta-hectori-primary.jpg'), ratio: 500/375,
    title: "Yellowstripe_goby_(Koumansetta_hectori)_(36717202045).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Labracinus cyclophthalmus': {
    image: require('../../assets/reference/labracinus-cyclophthalmus-primary.jpg'), ratio: 500/375,
    title: "Firetail_dottyback_(Labracinus_cyclophthalmus).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Lagenandra meeboldii': {
    image: require('../../assets/reference/lagenandra-meeboldii-primary.jpg'), ratio: 500/666,
    title: "Lagenandra_meeboldii_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Larabicus quadrilineatus': {
    image: require('../../assets/reference/larabicus-quadrilineatus-primary.jpg'), ratio: 500/333,
    title: "Lábrido_de_cuatro_líneas_(Larabicus_quadrilineatus),_parque_nacional_Ras_Muhammad,_Egipto,_2022-03-26,_DD_39.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Leptodictyum riparium': {
    image: require('../../assets/reference/leptodictyum-riparium-primary.jpg'), ratio: 500/333,
    title: "Leptodictyum_riparium_(a,_144821-480959)_9425.JPG", author: "HermannSchachner",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Lindernia rotundifolia': {
    image: require('../../assets/reference/lindernia-rotundifolia-primary.jpg'), ratio: 500/659,
    title: "Lindernia_rotundifolia_01.JPG", author: "Vinayaraj",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ludwigia arcuata': {
    image: require('../../assets/reference/ludwigia-arcuata-primary.jpg'), ratio: 500/353,
    title: "Ludwigia_arcuata_L._repens_Walter_(AM_AK305378-1).jpg", author: "Auckland Museum",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Ludwigia repens': {
    image: require('../../assets/reference/ludwigia-repens-primary.jpg'), ratio: 500/391,
    title: "Ludwigia_repens_with_a_water_root_-_20091016.jpg", author: "Show ryu.",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Meiacanthus mossambicus': {
    image: require('../../assets/reference/meiacanthus-mossambicus-primary.jpg'), ratio: 500/375,
    title: "Meiacanthus_mossambicus_259394036.jpg", author: "Emanuele Santarelli",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Melanotaenia lacustris': {
    image: require('../../assets/reference/melanotaenia-lacustris-primary.jpg'), ratio: 500/333,
    title: "Melanotaenia_lacustris.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Micranthemum umbrosum': {
    image: require('../../assets/reference/micranthemum-umbrosum-primary.jpg'), ratio: 500/281,
    title: "Micranthemum_umbrosum_(J.F._Gmel.)_S.F._Blake_(9714581011).jpg", author: "Alex Popovkin, Bahia, Brazil",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Microsorum pteropus': {
    image: require('../../assets/reference/microsorum-pteropus-primary.jpg'), ratio: 500/375,
    title: "Java_fern_(microsorum_pteropus)_in_natural_habitat_in_West_Peninsular_Malaysia.jpg", author: "Fhurzan",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Monosolenium tenerum': {
    image: require('../../assets/reference/monosolenium-tenerum-primary.jpg'), ratio: 500/375,
    title: "Monosolenium_tenerum_kz01.jpg", author: "Krzysztof Ziarnek, Kenraiz",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Montipora digitata': {
    image: require('../../assets/reference/montipora-digitata-primary.jpg'), ratio: 500/333,
    title: "Coral_(Montipora_digitata),_Anilao,_Filipinas,_2023-08-23,_DD_115.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Montipora verrucosa': {
    image: require('../../assets/reference/montipora-verrucosa-primary.jpg'), ratio: 500/375,
    title: "Montipora_verrucosa_231632861.jpg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Myxocyprinus asiaticus': {
    image: require('../../assets/reference/myxocyprinus-asiaticus-primary.jpg'), ratio: 500/375,
    title: "Myxocyprinus_asiaticus.jpg", author: "Lokionly",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Neopomacentrus azysron': {
    image: require('../../assets/reference/neopomacentrus-azysron-primary.jpg'), ratio: 500/333,
    title: "Neopomacentrus_azysron_Yellowtail_Demoiselle.jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Odontanthias borbonius': {
    image: require('../../assets/reference/odontanthias-borbonius-primary.jpg'), ratio: 500/387,
    title: "Odontanthias_borbonius_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016_2.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Ophiomastix annulosa': {
    image: require('../../assets/reference/ophiomastix-annulosa-primary.jpg'), ratio: 500/376,
    title: "Ophiomastix_annulosa.JPG", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Opistognathus aurifrons': {
    image: require('../../assets/reference/opistognathus-aurifrons-primary.jpg'), ratio: 500/409,
    title: "Opistognathus_aurifrons_02.jpg", author: "Michael Wolf",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Otocinclus cocama': {
    image: require('../../assets/reference/otocinclus-cocama-primary.jpg'), ratio: 500/326,
    title: "Otocinclus_cocama_2.jpg", author: "Frank M. Greco",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Oxymonacanthus longirostris': {
    image: require('../../assets/reference/oxymonacanthus-longirostris-primary.jpg'), ratio: 500/333,
    title: "Longnose_filefish_Oxymonacanthus_longirostris_(7663522746).jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paracheilinus cyaneus': {
    image: require('../../assets/reference/paracheilinus-cyaneus-primary.jpg'), ratio: 500/375,
    title: "Blue_flasherwrasse_(Paracheilinus_cyaneus)_(38653765490).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Paracirrhites arcatus': {
    image: require('../../assets/reference/paracirrhites-arcatus-primary.jpg'), ratio: 500/374,
    title: "Cirrhitidae_-_Paracirrhites_arcatus.jpg", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pervagor melanocephalus': {
    image: require('../../assets/reference/pervagor-melanocephalus-primary.jpg'), ratio: 500/374,
    title: "Pervagor_melanocephalus_364035709.jpg", author: "Ditch Townsend",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Petitella rhodostoma': {
    image: require('../../assets/reference/petitella-rhodostoma-primary.jpg'), ratio: 500/351,
    title: "Petitella_rhodostoma,_Bernat_Arlandis,_2013.jpg", author: "Bernat Arlandis",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pogostemon deccanensis': {
    image: require('../../assets/reference/pogostemon-deccanensis-primary.jpg'), ratio: 500/375,
    title: "Pogostemon_deccanensis_(6326680660).jpg", author: "Dinesh Valke from Thane, India",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pogostemon quadrifolius': {
    image: require('../../assets/reference/pogostemon-quadrifolius-primary.jpg'), ratio: 500/641,
    title: "Pogostemon_quadrifolius_10.JPG", author: "Vinayaraj",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pogostemon stellatus': {
    image: require('../../assets/reference/pogostemon-stellatus-primary.jpg'), ratio: 500/646,
    title: "Pogostemon_stellatus_flowers.JPG", author: "Show_ryu",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pomacentrus auriventris': {
    image: require('../../assets/reference/pomacentrus-auriventris-primary.jpg'), ratio: 500/300,
    title: "Goldbelly_Damsel_(Pomacentrus_auriventris)_(8477473174).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pseudochromis fuscus': {
    image: require('../../assets/reference/pseudochromis-fuscus-primary.jpg'), ratio: 500/375,
    title: "Dusky_dottyback_(Pseudochromis_fuscus).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pterois antennata': {
    image: require('../../assets/reference/pterois-antennata-primary.jpg'), ratio: 500/300,
    title: "Broadbarred_Firefish_(Pterois_antennata)_(6103400856).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pterophyllum altum': {
    image: require('../../assets/reference/pterophyllum-altum-primary.jpg'), ratio: 500/332,
    title: "Group_of_Pterophyllum_Altum.jpg", author: "Jeff Kubina",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pterophyllum leopoldi': {
    image: require('../../assets/reference/pterophyllum-leopoldi-primary.jpg'), ratio: 500/375,
    title: "Labroidei_-_Pterophyllum_leopoldi_-_2.jpg", author: "Emőke Dénes",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Riccia fluitans': {
    image: require('../../assets/reference/riccia-fluitans-primary.jpg'), ratio: 500/375,
    title: "Riccia_fluitans_1_(Piotr_Kuczynski).jpg", author: "Piotr Kuczynski",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Rotala indica': {
    image: require('../../assets/reference/rotala-indica-primary.jpg'), ratio: 500/375,
    title: "Rotala_indica_var._uliginosa.JPG", author: "Show_ryu",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Rotala macrandra': {
    image: require('../../assets/reference/rotala-macrandra-primary.jpg'), ratio: 500/375,
    title: "Rotala_macrandra_(8583650062).jpg", author: "Dinesh Valke from Thane, India",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Sarcophyton elegans': {
    image: require('../../assets/reference/sarcophyton-elegans-primary.jpg'), ratio: 500/333,
    title: "Yellow_fiji_leather_coral_Sarcophyton_elegans_(7662876746).jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Shinnersia rivularis': {
    image: require('../../assets/reference/shinnersia-rivularis-primary.jpg'), ratio: 500/463,
    title: "Shinnersia_rivularis.jpg", author: "Rs79",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Sinularia brassica': {
    image: require('../../assets/reference/sinularia-brassica-primary.jpg'), ratio: 500/398,
    title: "Sinularia_brassica,_Maldivas.jpg", author: "Neville Wootton",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Steatocranus casuarius': {
    image: require('../../assets/reference/steatocranus-casuarius-primary.jpg'), ratio: 500/500,
    title: "猴頭鯛_Steatocranus_casuarius_-_panoramio.jpg", author: "lienyuan lee",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Stenopus tenuirostris': {
    image: require('../../assets/reference/stenopus-tenuirostris-primary.jpg'), ratio: 500/375,
    title: "Blue_boxer_shrimp_(Stenopus_tenuirostris)_(48929246528).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Synodontis eupterus': {
    image: require('../../assets/reference/synodontis-eupterus-primary.jpg'), ratio: 500/279,
    title: "Featherfin_squeaker_(Synodontis_eupterus).jpg", author: "Cucumberkvp.",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Trichogaster lalius': {
    image: require('../../assets/reference/trichogaster-lalius-primary.jpg'), ratio: 500/310,
    title: "Colisa_lalia_-_Trichogaster_lalius_(aka).jpg", author: "André Karwath aka Aka",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Trigonostigma hengeli': {
    image: require('../../assets/reference/trigonostigma-hengeli-primary.jpg'), ratio: 500/375,
    title: "Cyprinidae_Trigonostigma_hengeli_1.jpg", author: "NasserHalaweh",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Urobatis pardalis': {
    image: require('../../assets/reference/urobatis-pardalis-primary.jpg'), ratio: 500/333,
    title: "Urobatis_pardalis.jpg", author: "LASZLO ILYES from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Utricularia graminifolia': {
    image: require('../../assets/reference/utricularia-graminifolia-primary.jpg'), ratio: 500/375,
    title: "Utricularia_graminifolia_by_KENPEI_01.jpg", author: "KENPEI",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chlamydogobius eremius': {
    image: require('../../assets/reference/chlamydogobius-eremius-d.jpg'), ratio: 500/358,
    title: "Male_desert_goby_(Chlamydogobius_eremius)_courting_a_female_1471-2148-11-233-1.jpeg", author: "Lehtonen T, Svensson P, Wong B",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Danio albolineatus': {
    image: require('../../assets/reference/danio-albolineatus-d.jpg'), ratio: 500/281,
    title: "Danio_albolineatus_254555018.jpg", author: "Павлик Лисицын",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Datnioides campbelli': {
    image: require('../../assets/reference/datnioides-campbelli-d.jpg'), ratio: 500/350,
    title: "New_Guinea_Tigerfish_(Datnioides_campbelli)_-_GRB.JPG", author: "George Berninger Jr.",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hydrocotyle leucocephala': {
    image: require('../../assets/reference/hydrocotyle-leucocephala-d.jpg'), ratio: 500/332,
    title: "Hydrocotyle_leucocephala_B.jpg", author: "Wouter Hagens",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthastrea pachysepta': {
    image: require('../../assets/reference/acanthastrea-pachysepta-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/558361358", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Acropora spathulata': {
    image: require('../../assets/reference/acropora-spathulata-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/712901585", author: "Martin Rady",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Actinia ebhayiensis': {
    image: require('../../assets/reference/actinia-ebhayiensis-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/654945401", author: "Vladislav Isaev",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Actinia nigropunctata': {
    image: require('../../assets/reference/actinia-nigropunctata-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/581020023", author: "Ben Jobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Actinia tabella': {
    image: require('../../assets/reference/actinia-tabella-d.jpg'), ratio: 500/383,
    title: "https://www.inaturalist.org/photos/94948121", author: "Lucy Keith-Diagne",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Aphyocharax anisitsi': {
    image: require('../../assets/reference/aphyocharax-anisitsi-d.jpg'), ratio: 500/281,
    title: "https://www.inaturalist.org/photos/63954585", author: "demianlescano",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Bacopa salzmannii': {
    image: require('../../assets/reference/bacopa-salzmannii-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/523049642", author: "Nicolas Olejnik",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Parupeneus barberinoides': {
    image: require('../../assets/reference/parupeneus-barberinoides-d.jpg'), ratio: 500/375,
    title: "Bicolor_goatfish_(Parupeneus_barberinoides)_(35883319404).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chromis atripectoralis': {
    image: require('../../assets/reference/chromis-atripectoralis-d.jpg'), ratio: 500/333,
    title: "https://www.inaturalist.org/photos/607585394", author: "cello caruso-turiello",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cirrhitichthys aureus': {
    image: require('../../assets/reference/cirrhitichthys-aureus-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/683254480", author: "呂一起(Lyu yi-chi)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Cyphastrea ocellina': {
    image: require('../../assets/reference/cyphastrea-ocellina-d.jpg'), ratio: 500/376,
    title: "https://www.inaturalist.org/photos/516018569", author: "Damien Wallace",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Desmopuntius hexazona': {
    image: require('../../assets/reference/desmopuntius-hexazona-d.jpg'), ratio: 500/380,
    title: "https://www.inaturalist.org/photos/250949112", author: "Zakqary Roy",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Ecsenius opsifrontalis': {
    image: require('../../assets/reference/ecsenius-opsifrontalis-d.jpg'), ratio: 500/416,
    title: "https://www.inaturalist.org/photos/348346484", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Elacatinus prochilos': {
    image: require('../../assets/reference/elacatinus-prochilos-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/504325744", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Haliotis asinina': {
    image: require('../../assets/reference/haliotis-asinina-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/578761685", author: "Daniel Eisenhauer",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Haliotis ovina': {
    image: require('../../assets/reference/haliotis-ovina-d.jpg'), ratio: 500/429,
    title: "https://www.inaturalist.org/photos/527007067", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Homophyllia australis': {
    image: require('../../assets/reference/homophyllia-australis-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/608768202", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Isaurus tuberculatus': {
    image: require('../../assets/reference/isaurus-tuberculatus-d.jpg'), ratio: 500/376,
    title: "https://www.inaturalist.org/photos/739787252", author: "Damien Wallace",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Juncus repens': {
    image: require('../../assets/reference/juncus-repens-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/645851552", author: "Amber M. King",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Lepisosteus platyrhincus': {
    image: require('../../assets/reference/lepisosteus-platyrhincus-d.jpg'), ratio: 500/231,
    title: "https://www.inaturalist.org/photos/606793553", author: "Angelica Burgos-Peraza",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Limulus polyphemus': {
    image: require('../../assets/reference/limulus-polyphemus-d.jpg'), ratio: 375/500,
    title: "https://www.inaturalist.org/photos/605081296", author: "Nick Tobler (Cowturtle)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Abalistes stellatus': {
    image: require('../../assets/reference/abalistes-stellatus-d.jpg'), ratio: 500/332,
    title: "AbalistStellatusorangkucing_(1).jpg", author: "orangkucing",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Betta albimarginata': {
    image: require('../../assets/reference/betta-albimarginata-d.jpg'), ratio: 500/517,
    title: "Whiteseam_betta.jpg", author: "User:JayWalsh",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chromis margaritifer': {
    image: require('../../assets/reference/chromis-margaritifer-d.jpg'), ratio: 500/375,
    title: "ShikokuSD.jpg", author: "Izuzuki",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Lobophyllia vitiensis': {
    image: require('../../assets/reference/lobophyllia-vitiensis-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/627942782", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Manucomplanus varians': {
    image: require('../../assets/reference/manucomplanus-varians-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/237472342", author: "Andrew McKinlay",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Margarites pupillus': {
    image: require('../../assets/reference/margarites-pupillus-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/604777681", author: "Guerric Haché",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Merulina ampliata': {
    image: require('../../assets/reference/merulina-ampliata-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/616191833", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Micromussa lordhowensis': {
    image: require('../../assets/reference/micromussa-lordhowensis-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/608769891", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Mycedium robokaki': {
    image: require('../../assets/reference/mycedium-robokaki-d.jpg'), ratio: 500/375,
    title: "https://www.inaturalist.org/photos/655353744", author: "Ben Costamagna",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Nerita polita': {
    image: require('../../assets/reference/nerita-polita-d.jpg'), ratio: 500/357,
    title: "https://www.inaturalist.org/photos/611293752", author: "Thomas Irvine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Ogilbyina novaehollandiae': {
    image: require('../../assets/reference/ogilbyina-novaehollandiae-d.jpg'), ratio: 296/500,
    title: "https://www.inaturalist.org/photos/768906225", author: "Jan Ebr & Ivana Ebrová",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Paracheilinus octotaenia': {
    image: require('../../assets/reference/paracheilinus-octotaenia-d.jpg'), ratio: 500/334,
    title: "https://www.inaturalist.org/photos/284160751", author: "Julien Renoult",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Pictocolumbella ocellata': {
    image: require('../../assets/reference/pictocolumbella-ocellata-d.jpg'), ratio: 500/376,
    title: "https://www.inaturalist.org/photos/354354899", author: "Zoltán Stekkelpak",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  'Pomacentrus moluccensis': {
    image: require('../../assets/reference/pomacentrus-moluccensis-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/610776447", author: "Luke Lythgoe",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Strombus pugilis': {
    image: require('../../assets/reference/strombus-pugilis-d.jpg'), ratio: 500/460,
    title: "https://www.inaturalist.org/photos/605573486", author: "Ashwin Srinivasan",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Thalassoma lutescens': {
    image: require('../../assets/reference/thalassoma-lutescens-d.jpg'), ratio: 500/500,
    title: "https://www.inaturalist.org/photos/608768889", author: "Susan Prior",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Enoplometopus daumi': {
    image: require('../../assets/reference/enoplometopus-daumi-d.jpg'), ratio: 500/387,
    title: "Enoplometopus.jpg", author: "User:Dawson",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Littorella uniflora': {
    image: require('../../assets/reference/littorella-uniflora-d.jpg'), ratio: 500/333,
    title: "LittorellaUniflora.jpg", author: "Christian Fischer",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pseudanthias bicolor': {
    image: require('../../assets/reference/pseudanthias-bicolor-d.jpg'), ratio: 500/375,
    title: "HutairoHG.jpg", author: "Izuzuki",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ptereleotris grammica': {
    image: require('../../assets/reference/ptereleotris-grammica-d.jpg'), ratio: 500/375,
    title: "SujiKYHya.jpg", author: "Izuzuki",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Rhodactis indosinensis': {
    image: require('../../assets/reference/rhodactis-indosinensis-d.jpg'), ratio: 500/375,
    title: "Mushroom_Coral_Morning.jpg", author: "RevolverOcelot",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Valenciennea sexguttata': {
    image: require('../../assets/reference/valenciennea-sexguttata-d.jpg'), ratio: 500/294,
    title: "Valencienneasexguttata.jpg", author: "Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
};

const additionalViews: Partial<Record<string, Credit>>[] = [
  {
  'Aplocheilus panchax': {
    image: require('../../assets/reference/aplocheilus-panchax-view-2.jpg'), ratio: 500/375,
    title: "Aplocheilus_panchax.jpg", author: "Sahat Ratmuangkhwang",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Amphiprion frenatus': {
    image: require('../../assets/reference/amphiprion-frenatus-view-2.jpg'), ratio: 500/356,
    title: "Tomato_clownfish,_Amphiprion_frenatus.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Astyanax mexicanus': {
    image: require('../../assets/reference/astyanax-mexicanus-view-2.jpg'), ratio: 500/333,
    title: "Mexican_Tetra_(Astyanax_mexicanus)_(2687270083).jpg", author: "Clinton & Charles Robertson from RAF Lakenheath, UK & San Marcos, TX, USA & UK",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Belonesox belizanus': {
    image: require('../../assets/reference/belonesox-belizanus-view-2.jpg'), ratio: 500/281,
    title: "Belonesox_belizanus_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016_2.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Centropyge bicolor': {
    image: require('../../assets/reference/centropyge-bicolor-view-2.jpg'), ratio: 500/300,
    title: "Bicolor_angelfish_(Centropyge_bicolor)_(40856469565)_(cropped).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodon semilarvatus': {
    image: require('../../assets/reference/chaetodon-semilarvatus-view-2.jpg'), ratio: 500/333,
    title: "Pez_mariposa_del_mar_Rojo_(Chaetodon_semilarvatus),_Yeda,_Arabia_Saudita,_2025-05-20,_DD_61.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cirrhitichthys aprinus': {
    image: require('../../assets/reference/cirrhitichthys-aprinus-view-2.jpg'), ratio: 500/398,
    title: "Cirrhitichthys_aprinus_348212606.jpg", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Chitala ornata': {
    image: require('../../assets/reference/chitala-ornata-view-2.jpg'), ratio: 500/280,
    title: "Chitala_Ornata.jpg", author: "Parkourprincess",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ecsenius midas': {
    image: require('../../assets/reference/ecsenius-midas-view-2.jpg'), ratio: 500/333,
    title: "Ecsenius_midas_(Starck,_1969).jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Gymnocorymbus ternetzi': {
    image: require('../../assets/reference/gymnocorymbus-ternetzi-view-2.jpg'), ratio: 500/333,
    title: "Gymnocorymbus_ternetzi.JPG", author: "emptyvi",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Geophagus brasiliensis': {
    image: require('../../assets/reference/geophagus-brasiliensis-view-2.jpg'), ratio: 500/287,
    title: "Geophagus_brasiliensis_c01.jpg", author: "Cezary Porycki",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Fundulus chrysotus': {
    image: require('../../assets/reference/fundulus-chrysotus-view-2.jpg'), ratio: 500/316,
    title: "Fundulus_chrysotus_UMFS_2.jpg", author: "Fredlyfish4",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fromia milleporella': {
    image: require('../../assets/reference/fromia-milleporella-view-2.jpg'), ratio: 500/374,
    title: "Hymenocera_picta_en_train_de_retourner_Fromia_milleporella.JPG", author: "Nathalie Rodrigues",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hyphessobrycon amandae': {
    image: require('../../assets/reference/hyphessobrycon-amandae-view-2.jpg'), ratio: 500/334,
    title: "Hyphessobrycon_amandae_A.jpg", author: "Klaus Rudloff",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Neoceratodus forsteri': {
    image: require('../../assets/reference/neoceratodus-forsteri-view-2.jpg'), ratio: 500/375,
    title: "Neoceratodus_forsteri,_2014-09-19.JPG", author: "Mitch Ames",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Nannacara anomala': {
    image: require('../../assets/reference/nannacara-anomala-view-2.jpg'), ratio: 500/375,
    title: "Nannacara_anomala_female1.jpg", author: "Borkowski.robert",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Monocirrhus polyacanthus': {
    image: require('../../assets/reference/monocirrhus-polyacanthus-view-2.jpg'), ratio: 500/667,
    title: "Monocirrhus_polyacanthus_03.jpg", author: "I, KENPEI",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Poecilia latipinna': {
    image: require('../../assets/reference/poecilia-latipinna-view-2.jpg'), ratio: 500/268,
    title: "Poecilia_latipinna,_I-75_N,_Fort_Lauderdale,_FL,_US_imported_from_iNaturalist_photo_360070481_(cropped).jpg", author: "(c) Nick Tobler (Cowturtle), some rights reserved (CC BY)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Protoreaster linckii': {
    image: require('../../assets/reference/protoreaster-linckii-view-2.jpg'), ratio: 500/333,
    title: "Estrella_de_mar_de_espinas_rojas_(Protoreaster_linckii),_Zanzíbar,_Tanzania,_2024-06-01,_DD_143.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Scleropages leichardti': {
    image: require('../../assets/reference/scleropages-leichardti-view-2.jpg'), ratio: 500/338,
    title: "Scleropages_leichardti_01.JPG", author: "Bjoertvedt",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pterapogon kauderni': {
    image: require('../../assets/reference/pterapogon-kauderni-view-2.jpg'), ratio: 500/375,
    title: "Banggai_cardinalfish_(Pterapogon_kauderni)_(43875107345).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pygoplites diacanthus': {
    image: require('../../assets/reference/pygoplites-diacanthus-view-2.jpg'), ratio: 500/333,
    title: "Pez_ángel_real_(Pygoplites_diacanthus),_parque_nacional_Ras_Muhammad,_Egipto,_2022-03-26,_DD_155.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Serranus scriba': {
    image: require('../../assets/reference/serranus-scriba-view-2.jpg'), ratio: 500/375,
    title: "Serranidae_-_Serranus_scriba.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cheilinus lunulatus': {
    image: require('../../assets/reference/cheilinus-lunulatus-view-2.jpg'), ratio: 500/375,
    title: "Broomtail_wrasse_cheilinus_lunulatus.JPG", author: "I, Photo2222",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Paracirrhites forsteri': {
    image: require('../../assets/reference/paracirrhites-forsteri-view-2.jpg'), ratio: 500/333,
    title: "Pez_halcón_de_cabeza_moteada_(Paracirrhites_forsteri),_parque_nacional_Ras_Muhammad,_Egipto,_2022-03-28,_DD_107.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Calcinus laevimanus': {
    image: require('../../assets/reference/calcinus-laevimanus-view-2.jpg'), ratio: 500/333,
    title: "Calcinus_laevimanus_2.JPG", author: "User:Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Pomacentrus pavo': {
    image: require('../../assets/reference/pomacentrus-pavo-view-2.jpg'), ratio: 500/334,
    title: "Antler_coral_(Pocillopora_grandis)_with_blue_damselfish_(Pomacentrus_pavo)_Moorea.jpg", author: "Charles J. Sharp",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Balistes vetula': {
    image: require('../../assets/reference/balistes-vetula-view-2.jpg'), ratio: 500/400,
    title: "Balistes_vetula_(queen_triggerfish)_(San_Salvador_Island,_Bahamas)_4.jpg", author: "James St. John",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Apistogramma agassizii': {
    image: require('../../assets/reference/apistogramma-agassizii-view-2.jpg'), ratio: 500/375,
    title: "Apistogramma_agassizii-02.jpg", author: "Sychriscar",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cephalopholis argus': {
    image: require('../../assets/reference/cephalopholis-argus-view-2.jpg'), ratio: 500/333,
    title: "Mero_azul_moteado_(Cephalopholis_argus),_Ambalihabe,_Madagascar,_2025-09-16,_DD_32.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cantherhines dumerilii': {
    image: require('../../assets/reference/cantherhines-dumerilii-view-2.jpg'), ratio: 500/375,
    title: "Cantherhines_dumerilii_592752156.jpg", author: "Cricket Raspet",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cyphotilapia frontosa': {
    image: require('../../assets/reference/cyphotilapia-frontosa-view-2.jpg'), ratio: 500/375,
    title: "Cyphotilapia_frontosa_(Wroclaw_zoo)-2.JPG", author: "Guérin Nicolas ( messages )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dascyllus albisella': {
    image: require('../../assets/reference/dascyllus-albisella-view-2.jpg'), ratio: 500/355,
    title: "Dascyllus_albisella.jpg", author: "Jen Wakefield-Dillier from USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Dascyllus reticulatus': {
    image: require('../../assets/reference/dascyllus-reticulatus-view-2.jpg'), ratio: 500/445,
    title: "Dascyllus_reticulatus_349632235.jpg", author: "portioid",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ctenolucius hujeta': {
    image: require('../../assets/reference/ctenolucius-hujeta-view-2.jpg'), ratio: 500/331,
    title: "Ctenolucius_hujeta_3.jpg", author: "Tino Strauss",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Eleocharis acicularis': {
    image: require('../../assets/reference/eleocharis-acicularis-view-2.jpg'), ratio: 500/417,
    title: "Eleocharis_acicularis.jpg", author: "Bernd Sauerwein",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dunckerocampus pessuliferus': {
    image: require('../../assets/reference/dunckerocampus-pessuliferus-view-2.jpg'), ratio: 500/375,
    title: "Dunckerocampus_pessuliferus_(30421955480).jpg", author: "Christian Gloor from Wakatobi Dive Resort, Indonesia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Mycteroperca rosacea': {
    image: require('../../assets/reference/mycteroperca-rosacea-view-2.jpg'), ratio: 500/375,
    title: "Mycteroperca_rosacea_622573599.jpg", author: "Justin Philbois",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Mayaca fluviatilis': {
    image: require('../../assets/reference/mayaca-fluviatilis-view-2.jpg'), ratio: 500/375,
    title: "Mayaca_fluviatilis_261166088.jpg", author: "Alex Abair",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Neolamprologus similis': {
    image: require('../../assets/reference/neolamprologus-similis-view-2.jpg'), ratio: 500/332,
    title: "Neolamprologus_similis2.jpg", author: "berzentei, Yvonne Turkans",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Platax pinnatus': {
    image: require('../../assets/reference/platax-pinnatus-view-2.jpg'), ratio: 500/332,
    title: "Platax_pinnatus_Captivity.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pterois miles': {
    image: require('../../assets/reference/pterois-miles-view-2.jpg'), ratio: 500/500,
    title: "Pez_fuego_diablo_(Pterois_miles),_Temple,_Sharm_el-Sheij,_Egipto,_2022-03-26,_DD,_DD_20.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Stichodactyla gigantea': {
    image: require('../../assets/reference/stichodactyla-gigantea-view-2.jpg'), ratio: 500/375,
    title: "Stichodactyla_gigantea,_Koh_Phangan.jpg", author: "Chalokum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Sphaerichthys vaillanti': {
    image: require('../../assets/reference/sphaerichthys-vaillanti-view-2.jpg'), ratio: 500/667,
    title: "Sphaerichthys_vaillanti_behind_Java_moss.jpg", author: "Gouramii",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Tridacna gigas': {
    image: require('../../assets/reference/tridacna-gigas-view-2.jpg'), ratio: 500/406,
    title: "Giant_clam_(Tridacna_gigas)_Michaelmas_Cay.jpg", author: "Charles J. Sharp",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Trichopsis vittata': {
    image: require('../../assets/reference/trichopsis-vittata-view-2.jpg'), ratio: 500/333,
    title: "Trichopsis_vittata.jpg", author: "BEDO (Thailand)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Tridacna maxima': {
    image: require('../../assets/reference/tridacna-maxima-view-2.jpg'), ratio: 500/333,
    title: "Almeja_gigante_(Tridacna_maxima),_Temple,_Sharm_el-Sheij,_Egipto,_2022-03-26,_DD_33.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Toxotes jaculatrix': {
    image: require('../../assets/reference/toxotes-jaculatrix-view-2.jpg'), ratio: 500/357,
    title: "Toxotes_jaculatrix.jpg", author: "Chrumps",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Vallisneria spiralis': {
    image: require('../../assets/reference/vallisneria-spiralis-view-2.jpg'), ratio: 500/326,
    title: "Vallisnérie_Vallisneria_spiralis_Brantôme-Dronne_2014_4.JPG", author: "Lamiot",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Terapon jarbua': {
    image: require('../../assets/reference/terapon-jarbua-view-2.jpg'), ratio: 500/333,
    title: "Terapon_jarbua_-_Fiji.jpg", author: "Paul Asman and Jill Lenoble",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Cheilodipterus quinquelineatus': {
    image: require('../../assets/reference/cheilodipterus-quinquelineatus-view-2.jpg'), ratio: 500/300,
    title: "Five-lined_Cardinalfish_(Cheilodipterus_quinquelineatus)_(6096754473).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Heteractis magnifica': {
    image: require('../../assets/reference/heteractis-magnifica-view-2.jpg'), ratio: 500/300,
    title: "Magnificent_Sea_Anemone_(Heteractis_magnifica)_with_Western_Clown_Anemonefishes_(Amphiprion_ocellaris)_(8454170152).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Platax orbicularis': {
    image: require('../../assets/reference/platax-orbicularis-view-2.jpg'), ratio: 500/457,
    title: "Platax_orbicularis_juvenil_2.jpg", author: "Chaloklum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acropora millepora': {
    image: require('../../assets/reference/acropora-millepora-view-2.jpg'), ratio: 500/375,
    title: "Acropora_millepora,_Poruma.JPG", author: "Michelle Jonker",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Pangasius sanitwongsei': {
    image: require('../../assets/reference/pangasius-sanitwongsei-view-2.jpg'), ratio: 500/332,
    title: "Pangasius_sanitwongsei_Aquarium_tropical_du_Palais_de_la_Porte_Dorée_10_04_2016.jpg", author: "Vassil",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Variabilichromis moorii': {
    image: require('../../assets/reference/variabilichromis-moorii-view-2.jpg'), ratio: 500/332,
    title: "Variabilichromis_moorii_juvénile..jpg", author: "JBenoit",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Tropheus duboisi': {
    image: require('../../assets/reference/tropheus-duboisi-view-2.jpg'), ratio: 500/409,
    title: "Tropheus_duboisi_Schoenbrunn2008.jpg", author: "Manfred Werner / Tsui",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Tropheus polli': {
    image: require('../../assets/reference/tropheus-polli-view-2.jpg'), ratio: 500/341,
    title: "Tropheus_polli1.jpg", author: "Originally uploaded by MidgleyDJ (Transferred by Cloudbound )",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Cynarina lacrymalis': {
    image: require('../../assets/reference/cynarina-lacrymalis-view-2.jpg'), ratio: 500/375,
    title: "Cynarina_lacrymalis_at_Bima_bay.JPG", author: "Alexander Vasenin",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus achilles': {
    image: require('../../assets/reference/acanthurus-achilles-view-2.jpg'), ratio: 500/376,
    title: "Acanthuridae_-_Acanthurus_achilles.JPG", author: "Hectonichus",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus leucosternon': {
    image: require('../../assets/reference/acanthurus-leucosternon-view-2.jpg'), ratio: 500/334,
    title: "Acanthurus_leucosternon_260264062.jpg", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus coeruleus': {
    image: require('../../assets/reference/acanthurus-coeruleus-view-2.jpg'), ratio: 500/334,
    title: "Atlantic_blue_tang_surgeonfish_(\"Acanthurus_coeruleus\")_-13092009a.jpg", author: "Sylfred1977",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus olivaceus': {
    image: require('../../assets/reference/acanthurus-olivaceus-view-2.jpg'), ratio: 500/441,
    title: "Acanthurus_olivaceus_586577592.jpg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthurus pyroferus': {
    image: require('../../assets/reference/acanthurus-pyroferus-view-2.jpg'), ratio: 500/313,
    title: "Chocolate_tang_-_Acanthurus_pyroferus.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acanthurus lineatus': {
    image: require('../../assets/reference/acanthurus-lineatus-view-2.jpg'), ratio: 500/289,
    title: "Acanthurus_lineatus_2_-_no_watermark.jpg", author: "Ewa Barska",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Acanthurus japonicus': {
    image: require('../../assets/reference/acanthurus-japonicus-view-2.jpg'), ratio: 500/375,
    title: "Acanthuridae_Acanthurus_japonicus_1.jpg", author: "NasserHalaweh",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus nigrofuscus': {
    image: require('../../assets/reference/acanthurus-nigrofuscus-view-2.jpg'), ratio: 500/334,
    title: "Acanthurus_nigrofuscus_444456511.jpg", author: "Georgina Jones",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hygrophila difformis': {
    image: require('../../assets/reference/hygrophila-difformis-view-2.jpg'), ratio: 500/667,
    title: "Hygrophila_difformis_also_known_as_water_wisteria_Submerged_and_Emmersed_growth_2.jpg", author: "Kephalian",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Odontodactylus scyllarus': {
    image: require('../../assets/reference/odontodactylus-scyllarus-view-2.jpg'), ratio: 500/333,
    title: "Odontodactylus_scyllarus_Réunion.jpg", author: "Cédric Péneau",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Proserpinaca palustris': {
    image: require('../../assets/reference/proserpinaca-palustris-view-2.jpg'), ratio: 500/375,
    title: "Proserpinaca_palustris_Ocean_County,_New_Jersey.jpg", author: "Michael Ellis",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Scartella cristata': {
    image: require('../../assets/reference/scartella-cristata-view-2.jpg'), ratio: 500/375,
    title: "Scartella_cristata_389465652.jpg", author: "Pauline Walsh Jacobson",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Egeria densa': {
    image: require('../../assets/reference/egeria-densa-view-2.jpg'), ratio: 500/308,
    title: "Egeria_densa_étang_de_Saint-Nolf_14_août_2015a3.JPG", author: "Lamiot",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Forcipiger flavissimus': {
    image: require('../../assets/reference/forcipiger-flavissimus-view-2.jpg'), ratio: 500/380,
    title: "Forcipiger_flavissimus_Réunion.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hottonia palustris': {
    image: require('../../assets/reference/hottonia-palustris-view-2.jpg'), ratio: 500/375,
    title: "Hottonia_palustris_on_dry_ground.jpg", author: "b.gliwa",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Macropharyngodon bipartitus': {
    image: require('../../assets/reference/macropharyngodon-bipartitus-view-2.jpg'), ratio: 500/357,
    title: "Macropharyngodon_bipartitus_initial.jpg", author: "Elisabeth Morcel",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus nigricauda': {
    image: require('../../assets/reference/acanthurus-nigricauda-view-2.jpg'), ratio: 500/404,
    title: "Acanthurus_nigricauda_486804431.jpg", author: "Jan Ebr & Ivana Ebrová",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthurus fowleri': {
    image: require('../../assets/reference/acanthurus-fowleri-view-2.jpg'), ratio: 500/375,
    title: "Acanthurus_fowleri.jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Allogalathea elegans': {
    image: require('../../assets/reference/allogalathea-elegans-view-2.jpg'), ratio: 500/506,
    title: "Allogalathea_elegans55.jpg", author: "TANAKA Juuyoh ( talk )",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acropora secale': {
    image: require('../../assets/reference/acropora-secale-view-2.jpg'), ratio: 500/667,
    title: "Acropora_secale_(Hard_coral).jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Aplysia argus': {
    image: require('../../assets/reference/aplysia-argus-view-2.jpg'), ratio: 500/595,
    title: "Aplysia_argus_Réunion.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Apistogramma nijsseni': {
    image: require('../../assets/reference/apistogramma-nijsseni-view-2.jpg'), ratio: 500/662,
    title: "Apistogramma_nijsseni_mf_mirror.jpg", author: "Sascha Biedermann, composite by MidgleyDJ at en.wikipedia",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Astropyga radiata': {
    image: require('../../assets/reference/astropyga-radiata-view-2.jpg'), ratio: 500/375,
    title: "Astropyga_radiata_group.JPG", author: "FredD",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Anableps anableps': {
    image: require('../../assets/reference/anableps-anableps-view-2.jpg'), ratio: 500/300,
    title: "Anableps_anableps_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Apolemichthys griffisi': {
    image: require('../../assets/reference/apolemichthys-griffisi-view-2.jpg'), ratio: 500/411,
    title: "Apolemichthys_griffisi_353544976.jpg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Arothron meleagris': {
    image: require('../../assets/reference/arothron-meleagris-view-2.jpg'), ratio: 500/333,
    title: "Arothron_meleagris_1.jpg", author: "LASZLO ILYES from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Arothron immaculatus': {
    image: require('../../assets/reference/arothron-immaculatus-view-2.jpg'), ratio: 500/288,
    title: "Arothron_immaculatus_-_Andrew_Deacon_-_78453348.jpeg", author: "Andrew Deacon",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Anisotremus virginicus': {
    image: require('../../assets/reference/anisotremus-virginicus-view-2.jpg'), ratio: 500/333,
    title: "Hemúlido_(Anisotremus_virginicus),_San_Pedro,_Belice,_2025-12-17,_DD_99.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Apistogramma borellii': {
    image: require('../../assets/reference/apistogramma-borellii-view-2.jpg'), ratio: 500/390,
    title: "Apistogramma_Borellii_opal.jpg", author: "Waylah",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Bacopa monnieri': {
    image: require('../../assets/reference/bacopa-monnieri-view-2.jpg'), ratio: 500/494,
    title: "Bacopa_monnieri_W_IMG_1612.jpg", author: "J.M.Garg",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Bodianus axillaris': {
    image: require('../../assets/reference/bodianus-axillaris-view-2.jpg'), ratio: 500/333,
    title: "Pez_puerco_de_axilas_moteadas_(Bodianus_axillaris),_mar_Rojo,_Egipto,_2023-04-17,_DD_87.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cabomba aquatica': {
    image: require('../../assets/reference/cabomba-aquatica-view-2.jpg'), ratio: 500/282,
    title: "Cabomba_aquatica_Aubl._(6926161489).jpg", author: "Alex Popovkin, Bahia, Brazil",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Boraras brigittae': {
    image: require('../../assets/reference/boraras-brigittae-view-2.jpg'), ratio: 500/377,
    title: "Nano-Aquarium_mit_Boraras_brigittae.JPG", author: "VivienneHarper",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acropora digitifera': {
    image: require('../../assets/reference/acropora-digitifera-view-2.jpg'), ratio: 500/375,
    title: "Acropora_digitifera_Macro_Maldives.jpg", author: "MDC Seamarc Maldives",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ceratophyllum demersum': {
    image: require('../../assets/reference/ceratophyllum-demersum-view-2.jpg'), ratio: 500/375,
    title: "Ceratophyllum_demersum_-_chiuluan_-_193786712.jpeg", author: "chiuluan",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cephalopholis formosa': {
    image: require('../../assets/reference/cephalopholis-formosa-view-2.jpg'), ratio: 500/333,
    title: "Cephalopholis_formosa_325460950.jpg", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cephalopholis urodeta': {
    image: require('../../assets/reference/cephalopholis-urodeta-view-2.jpg'), ratio: 500/333,
    title: "Cephalopholis_urodeta_427267379.jpg", author: "Ioannis Magouras",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cetoscarus bicolor': {
    image: require('../../assets/reference/cetoscarus-bicolor-view-2.jpg'), ratio: 500/333,
    title: "Pez_loro_bicolor_(Cetoscarus_bicolor),_Yeda,_Arabia_Saudita,_2025-05-23,_DD_11.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cantherhines pardalis': {
    image: require('../../assets/reference/cantherhines-pardalis-view-2.jpg'), ratio: 500/375,
    title: "Cantherhines_pardalis_16124758_(cropped).jpg", author: "Andrew Deacon",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Pocillopora meandrina': {
    image: require('../../assets/reference/pocillopora-meandrina-view-2.jpg'), ratio: 500/375,
    title: "Pocillopora_meandrina-tidepool.jpg", author: "Peterwchen",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Anemonia alicemartinae': {
    image: require('../../assets/reference/anemonia-alicemartinae-view-2.jpg'), ratio: 500/375,
    title: "Anemonia_alicemartinae_group.jpg", author: "Erasmo Macaya",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Channa micropeltes': {
    image: require('../../assets/reference/channa-micropeltes-view-2.jpg'), ratio: 500/282,
    title: "Channa_micropeltes_-_Tête_de_serpent_-_Aqua_Porte_Dorée_01.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromis viridis': {
    image: require('../../assets/reference/chromis-viridis-view-2.jpg'), ratio: 500/372,
    title: "Chromis_viridis_mâle_nuptial.JPG", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chelidonura varians': {
    image: require('../../assets/reference/chelidonura-varians-view-2.jpg'), ratio: 500/471,
    title: "Chelidonura_varians.jpg", author: "Steve Childs from Lancaster, UK",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Chaetodontoplus duboulayi': {
    image: require('../../assets/reference/chaetodontoplus-duboulayi-view-2.jpg'), ratio: 500/375,
    title: "Chaetodontoplus_duboulayi_02_by_Line1.JPG", author: "Liné1",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Chrysiptera rollandi': {
    image: require('../../assets/reference/chrysiptera-rollandi-view-2.jpg'), ratio: 500/333,
    title: "Damisela_de_Rolland_(Chrysiptera_rollandi),_Anilao,_Filipinas,_2023-08-22,_DD_287.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Colochirus robustus': {
    image: require('../../assets/reference/colochirus-robustus-view-2.jpg'), ratio: 500/375,
    title: "Colochirus_robustus1.jpg", author: "Anders Poulsen",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Channa pleurophthalma': {
    image: require('../../assets/reference/channa-pleurophthalma-view-2.jpg'), ratio: 500/266,
    title: "Punkt-Schlangenkopf_(Channa_pleurophthalma)_4.jpg", author: "Haplochromis",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Hypselodoris bennetti': {
    image: require('../../assets/reference/hypselodoris-bennetti-view-2.jpg'), ratio: 500/332,
    title: "Hypselodoris_bennetti_02.jpg", author: "Taso Viglas from Sydney, Australia",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Hypselodoris kanga': {
    image: require('../../assets/reference/hypselodoris-kanga-view-2.jpg'), ratio: 500/326,
    title: "Hypselodoris_kanga,_Koh_Phangan_3.jpg", author: "Chaloklum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Cynotilapia afra': {
    image: require('../../assets/reference/cynotilapia-afra-view-2.jpg'), ratio: 500/234,
    title: "Cynotilapia_afra_female.jpg", author: "Alexandra Tyers",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Culcita novaeguineae': {
    image: require('../../assets/reference/culcita-novaeguineae-view-2.jpg'), ratio: 500/667,
    title: "Culcita_novaeguineae.jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Cypraea tigris': {
    image: require('../../assets/reference/cypraea-tigris-view-2.jpg'), ratio: 500/373,
    title: "Cypraea_tigris_01.JPG", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Coris gaimard': {
    image: require('../../assets/reference/coris-gaimard-view-2.jpg'), ratio: 500/333,
    title: "Coris_gaimard_real.jpg", author: "laszlo-photo",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Aplysia fasciata': {
    image: require('../../assets/reference/aplysia-fasciata-view-2.jpg'), ratio: 500/375,
    title: "Aplysia_fasciata_-_Mottled_sea_hare_(Sea_slug),_γυμνοσάλιαγκας_θαλάσσης.jpg", author: "Dimitris Siskopoulos from Alexandroupolis, Greece",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Calcinus seurati': {
    image: require('../../assets/reference/calcinus-seurati-view-2.jpg'), ratio: 500/375,
    title: "Calcinus_seurati-in_water.jpg", author: "Peterwchen",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Diadema setosum': {
    image: require('../../assets/reference/diadema-setosum-view-2.jpg'), ratio: 500/375,
    title: "Diadema_setosum_(Kenya).JPG", author: "FredD",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Epinephelus flavocaeruleus': {
    image: require('../../assets/reference/epinephelus-flavocaeruleus-view-2.jpg'), ratio: 500/333,
    title: "Mero_azul_y_amarillo_(Epinephelus_flavocaeruleus),_Mauricio,_2025-09-23,_DD_93.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ecsenius stigmatura': {
    image: require('../../assets/reference/ecsenius-stigmatura-view-2.jpg'), ratio: 500/500,
    title: "Ecsenius_stigmatura_in_a_rock.jpg", author: "AggieFish",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Eucidaris tribuloides': {
    image: require('../../assets/reference/eucidaris-tribuloides-view-2.jpg'), ratio: 500/375,
    title: "Eucidaris_tribuloides_São_Tomé.jpg", author: "Sylvain Le Bris",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ecsenius lividanalis': {
    image: require('../../assets/reference/ecsenius-lividanalis-view-2.jpg'), ratio: 500/400,
    title: "Ecsenius_lividanalis_-_Roger_Rittmaster_-_696431103.jpeg", author: "Roger Rittmaster",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Echinophyllia aspera': {
    image: require('../../assets/reference/echinophyllia-aspera-view-2.jpg'), ratio: 500/500,
    title: "Coral_(Echinophyllia_aspera),_mar_Rojo,_Egipto,_2023-04-18,_DD_96.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Gymnothorax miliaris': {
    image: require('../../assets/reference/gymnothorax-miliaris-view-2.jpg'), ratio: 500/667,
    title: "Gymnothorax_miliaris_(Goldentail_Moray).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Gobiodon citrinus': {
    image: require('../../assets/reference/gobiodon-citrinus-view-2.jpg'), ratio: 500/667,
    title: "Gobiodon_citrinus2.JPG", author: "I, Photo2222",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Gomphosus varius': {
    image: require('../../assets/reference/gomphosus-varius-view-2.jpg'), ratio: 500/221,
    title: "Gomphosus_varius_-_Wilhelma_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Gastromyzon ctenocephalus': {
    image: require('../../assets/reference/gastromyzon-ctenocephalus-view-2.jpg'), ratio: 500/377,
    title: "Gastromyzon_ctenocephalus_picture2.jpg", author: "HelinaKa",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fromia indica': {
    image: require('../../assets/reference/fromia-indica-view-2.jpg'), ratio: 500/375,
    title: "Fromia_indica_Maldives.JPG", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Favites pentagona': {
    image: require('../../assets/reference/favites-pentagona-view-2.jpg'), ratio: 500/387,
    title: "Favites_pentagona.jpg", author: "Philippe Bourjon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Euphyllia glabrescens': {
    image: require('../../assets/reference/euphyllia-glabrescens-view-2.jpg'), ratio: 500/375,
    title: "Euphyllia_glabrescens_(Hard_coral)_with_polyps_extended.jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Girardinus metallicus': {
    image: require('../../assets/reference/girardinus-metallicus-view-2.jpg'), ratio: 500/328,
    title: "Girardinus_metallicus_(metal_girardinus)_(cropped).jpg", author: "Livebearerguy",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holacanthus bermudensis': {
    image: require('../../assets/reference/holacanthus-bermudensis-view-2.jpg'), ratio: 500/480,
    title: "Holacanthus_bermudensis_424606965_(cropped).jpg", author: "James-LaFontaine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Hippopus hippopus': {
    image: require('../../assets/reference/hippopus-hippopus-view-2.jpg'), ratio: 500/375,
    title: "Hippopus_hippopus_Vanuatu_2.jpg", author: "Frédéric Ducarme",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Holacanthus passer': {
    image: require('../../assets/reference/holacanthus-passer-view-2.jpg'), ratio: 500/333,
    title: "Pez_ángel_real_(Holacanthus_passer),_Cabo_Pulmo,_Baja_California,_México,_2024-12-19,_DD_67.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Heterandria formosa': {
    image: require('../../assets/reference/heterandria-formosa-view-2.jpg'), ratio: 500/323,
    title: "Least_killifish_female_Heterandria_formosa.jpg", author: "Brian Gratwicke",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Heliofungia actiniformis': {
    image: require('../../assets/reference/heliofungia-actiniformis-view-2.jpg'), ratio: 500/500,
    title: "Coral_(Heliofungia_actiniformis),_Anilao,_Filipinas,_2023-08-21,_DD_15.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Lysmata amboinensis': {
    image: require('../../assets/reference/lysmata-amboinensis-view-2.jpg'), ratio: 500/333,
    title: "Lysmata_amboinensis_cleans_mouth_of_a_Moray_eel.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Linckia laevigata': {
    image: require('../../assets/reference/linckia-laevigata-view-2.jpg'), ratio: 500/375,
    title: "Linckia_laevigata_Tonga.jpg", author: "dr.scott.mills",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Limnophila sessiliflora': {
    image: require('../../assets/reference/limnophila-sessiliflora-view-2.jpg'), ratio: 500/366,
    title: "Limnophila_sessiliflora_(Asian_Ambulia)_in_Hyderabad,_AP_W_IMG_1415.jpg", author: "J.M.Garg",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Melanochromis auratus': {
    image: require('../../assets/reference/melanochromis-auratus-view-2.jpg'), ratio: 500/328,
    title: "Melanochromis_auratus_(male).jpg", author: "Vlad Butsky from San Jose, CA, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Macropharyngodon meleagris': {
    image: require('../../assets/reference/macropharyngodon-meleagris-view-2.jpg'), ratio: 500/375,
    title: "Leopard_wrasse_juvenile_(Macropharyngodon_meleagris)_(35031451053).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Ludwigia palustris': {
    image: require('../../assets/reference/ludwigia-palustris-view-2.jpg'), ratio: 500/667,
    title: "Ludwigia_palustris_258349719.jpg", author: "Alex Abair",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Leporinus fasciatus': {
    image: require('../../assets/reference/leporinus-fasciatus-view-2.jpg'), ratio: 500/335,
    title: "Leporinus_fasciatus_205538267.jpg", author: "Whaldener Endo",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Macropharyngodon negrosensis': {
    image: require('../../assets/reference/macropharyngodon-negrosensis-view-2.jpg'), ratio: 500/330,
    title: "Black_leopard_wrasse_juvenile_(Macropharyngodon_negrosensis)_(23665966118)_(cropped).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neocaridina davidi': {
    image: require('../../assets/reference/neocaridina-davidi-view-2.jpg'), ratio: 500/453,
    title: "Neocaridina_davidi_shrimplet.jpg", author: "Nayar Ihale Malog",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Naso brevirostris': {
    image: require('../../assets/reference/naso-brevirostris-view-2.jpg'), ratio: 500/361,
    title: "Naso_brevirostris_&_Labroides_dimidiatus.jpg", author: "Edward Callaghan",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Neoglyphidodon melas': {
    image: require('../../assets/reference/neoglyphidodon-melas-view-2.jpg'), ratio: 500/333,
    title: "Black_damsel_juvenile_(Neoglyphidodon_melas)_(37085134491)_(cropped).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Microspathodon chrysurus': {
    image: require('../../assets/reference/microspathodon-chrysurus-view-2.jpg'), ratio: 500/375,
    title: "Damselfish-Microspathodon_chrysurus.jpg", author: "Jaro Nemčok",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Naso elegans': {
    image: require('../../assets/reference/naso-elegans-view-2.jpg'), ratio: 500/483,
    title: "Naso_elegans_Oceanopolis.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Metynnis argenteus': {
    image: require('../../assets/reference/metynnis-argenteus-view-2.jpg'), ratio: 500/400,
    title: "Silver_dollar_-_Metynnis_argenteus.jpg", author: "Greg Hume",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Nannostomus eques': {
    image: require('../../assets/reference/nannostomus-eques-view-2.jpg'), ratio: 500/333,
    title: "Nannostomus_eques_1.jpg", author: "Fajoe",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Neolamprologus multifasciatus': {
    image: require('../../assets/reference/neolamprologus-multifasciatus-view-2.jpg'), ratio: 500/333,
    title: "Neolamprologus_multifasciatus_male.JPG", author: "Richard A. Ingebrigtsen",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Neolamprologus leleupi': {
    image: require('../../assets/reference/neolamprologus-leleupi-view-2.jpg'), ratio: 500/374,
    title: "Large_Neolamprologus_leleupi.jpg", author: "HblairH",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ostorhinchus compressus': {
    image: require('../../assets/reference/ostorhinchus-compressus-view-2.jpg'), ratio: 500/346,
    title: "Ostorhinchus_compressus_JUV_01944.jpg", author: "Ditch Townsend",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Neoglyphidodon nigroris': {
    image: require('../../assets/reference/neoglyphidodon-nigroris-view-2.jpg'), ratio: 500/375,
    title: "Scarface_damsel_juvenile_(Neoglyphidodon_nigroris)_(39851325643).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Nymphoides hydrophylla': {
    image: require('../../assets/reference/nymphoides-hydrophylla-view-2.jpg'), ratio: 500/332,
    title: "Nymphoides_hydrophylla_7917.jpg", author: "Vengolis",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Fromia monilis': {
    image: require('../../assets/reference/fromia-monilis-view-2.jpg'), ratio: 500/300,
    title: "Elegant_Necklace_Starfish_(Fromia_monilis)_(8488880713).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Condylactis gigantea': {
    image: require('../../assets/reference/condylactis-gigantea-view-2.jpg'), ratio: 500/376,
    title: "Condylactis_gigantea_(Giant_Anemone-yellow_tip_variation).jpg", author: "Nhobgood ( talk ) Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthastrea rotundoflora': {
    image: require('../../assets/reference/acanthastrea-rotundoflora-view-2.jpg'), ratio: 500/375,
    title: "Acanthastrea_rotundoflora_-_Debra_Baker_-_395117593.jpeg", author: "Debra Baker",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Fromia polypora': {
    image: require('../../assets/reference/fromia-polypora-view-2.jpg'), ratio: 500/375,
    title: "Fromia_polypora_Many_spotted_seastar_PC290516.JPG", author: "Peter Southwood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Holothuria forskali': {
    image: require('../../assets/reference/holothuria-forskali-view-2.jpg'), ratio: 500/333,
    title: "Pepino_de_mar_negro_(Holothuria_forskali),_Parque_natural_de_la_Arrábida,_Portugal,_2020-07-31,_DD_102.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Phyllidia elegans': {
    image: require('../../assets/reference/phyllidia-elegans-view-2.jpg'), ratio: 500/333,
    title: "Babosa_de_mar_(Phyllidia_elegans),_Anilao,_Filipinas,_2023-08-21,_DD_137.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Chromodoris willani': {
    image: require('../../assets/reference/chromodoris-willani-view-2.jpg'), ratio: 500/500,
    title: "Babosa_de_mar_(Chromodoris_willani),_Anilao,_Filipinas,_2023-08-21,_DD_146.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Hydrocynus goliath': {
    image: require('../../assets/reference/hydrocynus-goliath-view-2.jpg'), ratio: 500/282,
    title: "Hydrocynus_goliath_-_Poisson-chien_-_Aqua_porte_Dorée_05.JPG", author: "Cedricguppy - Loury Cédric",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Goniopora columna': {
    image: require('../../assets/reference/goniopora-columna-view-2.jpg'), ratio: 500/422,
    title: "Goniopora_columna.jpg", author: "Chaloklum Diving",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Chromodoris annae': {
    image: require('../../assets/reference/chromodoris-annae-view-2.jpg'), ratio: 500/500,
    title: "Babosas_de_mar_(Chromodoris_annae),_Anilao,_Filipinas,_2023-08-21,_DD_123-124_FS.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acropora nasuta': {
    image: require('../../assets/reference/acropora-nasuta-view-2.jpg'), ratio: 500/375,
    title: "Acropora_nasuta_(Hard_coral).jpg", author: "Nhobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Marsilea minuta': {
    image: require('../../assets/reference/marsilea-minuta-view-2.jpg'), ratio: 500/375,
    title: "Fig._04_Marsilea_minuta.jpg", author: "Ruppia2000",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Ophiocoma echinata': {
    image: require('../../assets/reference/ophiocoma-echinata-view-2.jpg'), ratio: 500/375,
    title: "Ophiocoma_echinata_on_Agelas_clathordes.jpg", author: "LASZLO ILYES (laszlo-photo) from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Poecilia wingei': {
    image: require('../../assets/reference/poecilia-wingei-view-2.jpg'), ratio: 500/333,
    title: "Campoma_Bridge_number_28_Poecilia_Wingei.jpg", author: "Dgrummon",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pelvicachromis pulcher': {
    image: require('../../assets/reference/pelvicachromis-pulcher-view-2.jpg'), ratio: 500/375,
    title: "Pelvicachromis_Pulcher.JPG", author: "Aquakeeper14",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Petenia splendida': {
    image: require('../../assets/reference/petenia-splendida-view-2.jpg'), ratio: 500/375,
    title: "Petenia_splendida.jpg", author: "© Citron",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Plectorhinchus chaetodonoides': {
    image: require('../../assets/reference/plectorhinchus-chaetodonoides-view-2.jpg'), ratio: 500/375,
    title: "Harlequin_sweetlips_(Plectorhinchus_chaetodonoides).jpg", author: "Rickard Zerpe",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Poecilia velifera': {
    image: require('../../assets/reference/poecilia-velifera-view-2.jpg'), ratio: 500/375,
    title: "Poecilia_velifera.jpg", author: "Massysmith",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Paretroplus menarambo': {
    image: require('../../assets/reference/paretroplus-menarambo-view-2.jpg'), ratio: 500/350,
    title: "Paretroplus_menarambo.jpg", author: "Bjoertvedt",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pholidichthys leucotaenia': {
    image: require('../../assets/reference/pholidichthys-leucotaenia-view-2.jpg'), ratio: 500/333,
    title: "Hal_-Pholidichthys_leucotaenia_-_1.jpg", author: "Emőke Dénes",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Plerogyra sinuosa': {
    image: require('../../assets/reference/plerogyra-sinuosa-view-2.jpg'), ratio: 500/373,
    title: "Plerogyra_sinuosa-1.jpg", author: "Oceanamazon",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Plectorhinchus lineatus': {
    image: require('../../assets/reference/plectorhinchus-lineatus-view-2.jpg'), ratio: 500/375,
    title: "Plectorhinchus_lineatus02.jpg", author: "Víctor Cebollada",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Phallichthys tico': {
    image: require('../../assets/reference/phallichthys-tico-view-2.jpg'), ratio: 500/373,
    title: "Phallichthys_tico_-_José_Fabricio_Vargas_Murillo.jpg", author: "José Fabricio Vargas Murillo",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pseudobalistes fuscus': {
    image: require('../../assets/reference/pseudobalistes-fuscus-view-2.jpg'), ratio: 500/333,
    title: "Blue_Triggerfish_-_Pseudobalistes_fuscus.jpg", author: "Francois Libert",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Polypterus senegalus': {
    image: require('../../assets/reference/polypterus-senegalus-view-2.jpg'), ratio: 500/319,
    title: "Polypterus_senegalus_-_Senegal-Flösselhecht,_close_up.jpg", author: "5snake5",
    license: 'CC0', terms: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
  },
  'Pristella maxillaris': {
    image: require('../../assets/reference/pristella-maxillaris-view-2.jpg'), ratio: 500/500,
    title: "Pristella_maxillaris.jpg", author: "Richard Bartz, Munich Makro Freak",
    license: 'CC BY-SA 2.5', terms: 'https://creativecommons.org/licenses/by-sa/2.5',
  },
  'Polypterus ornatipinnis': {
    image: require('../../assets/reference/polypterus-ornatipinnis-view-2.jpg'), ratio: 500/299,
    title: "Polypterus_ornatipinnis_VA_01.jpg", author: "Bloopityboop",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Pomacanthus maculosus': {
    image: require('../../assets/reference/pomacanthus-maculosus-view-2.jpg'), ratio: 500/311,
    title: "Pomacanthus_maculosus_-_Wilhelma_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pomacanthus zonipectus': {
    image: require('../../assets/reference/pomacanthus-zonipectus-view-2.jpg'), ratio: 500/375,
    title: "Pomacanthus_zonipectus.jpg", author: "LASZLO ILYES from Cleveland, Ohio, USA",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pomacanthus semicirculatus': {
    image: require('../../assets/reference/pomacanthus-semicirculatus-view-2.jpg'), ratio: 500/397,
    title: "Pomacanthus_semicirculatus_3.jpg", author: "Stan Shebs",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Macrodactyla doreensis': {
    image: require('../../assets/reference/macrodactyla-doreensis-view-2.jpg'), ratio: 500/416,
    title: "Anémona_(Radianthus_doreensis),_Anilao,_Filipinas,_2023-08-24,_DD_178.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  },
  {
  'Calcinus laevimanus': {
    image: require('../../assets/reference/calcinus-laevimanus-view-3.jpg'), ratio: 500/395,
    title: "Calcinus_laevimanus_Réunion.jpg", author: "Philippe Boujon",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Pomacentrus pavo': {
    image: require('../../assets/reference/pomacentrus-pavo-view-3.jpg'), ratio: 500/392,
    title: "Pomacentrus_pavo,_Emily_Bay,_Kingston_2899,_Norfolk_Island_imported_from_iNaturalist_photo_509494160_(cropped).jpg", author: "(c) Susan Prior, some rights reserved (CC BY)",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Dascyllus albisella': {
    image: require('../../assets/reference/dascyllus-albisella-view-3.jpg'), ratio: 500/363,
    title: "Dascyllus_albisella_juvenile.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Dascyllus reticulatus': {
    image: require('../../assets/reference/dascyllus-reticulatus-view-3.jpg'), ratio: 500/375,
    title: "Dascyllus_reticulatus_(Reticulated_dascyllus)_in_Acropora_loripa_(Hard_coral).jpg", author: "Nhobgood Nick Hobgood",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Eleocharis acicularis': {
    image: require('../../assets/reference/eleocharis-acicularis-view-3.jpg'), ratio: 500/333,
    title: "Eleocharis_acicularis_plant_(02).jpg", author: "NatureShutterbug",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Pterois miles': {
    image: require('../../assets/reference/pterois-miles-view-3.jpg'), ratio: 500/500,
    title: "Pez_fuego_diablo_(Pterois_miles),_Temple,_Sharm_el-Sheij,_Egipto,_2022-03-26,_DD_19.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Stichodactyla gigantea': {
    image: require('../../assets/reference/stichodactyla-gigantea-view-3.jpg'), ratio: 500/375,
    title: "Stichodactyla_gigantea,_Reunión.jpg", author: "Ryan McMinds",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Heteractis magnifica': {
    image: require('../../assets/reference/heteractis-magnifica-view-3.jpg'), ratio: 500/300,
    title: "Magnificent_Sea_Anemone_(retracted)_(Heteractis_magnifica)_with_Western_Clown_Anemonefishes_(Amphiprion_ocellaris)_(8455613925).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Pygoplites diacanthus': {
    image: require('../../assets/reference/pygoplites-diacanthus-view-3.jpg'), ratio: 500/325,
    title: "Pygoplites_diacanthus_01.jpg", author: "H. Zell",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Tridacna maxima': {
    image: require('../../assets/reference/tridacna-maxima-view-3.jpg'), ratio: 500/375,
    title: "Tridacna_maxima_Thiladhoo.JPG", author: "Ahmed Abdul Rahman",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Mayaca fluviatilis': {
    image: require('../../assets/reference/mayaca-fluviatilis-view-3.jpg'), ratio: 500/375,
    title: "Mayaca_fluviatilis_flower.jpg", author: "João Medeiros",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Egeria densa': {
    image: require('../../assets/reference/egeria-densa-view-3.jpg'), ratio: 500/403,
    title: "Egeria_densa_étang_de_Saint-Nolf_14_août_2015b3.JPG", author: "Lamiot",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Forcipiger flavissimus': {
    image: require('../../assets/reference/forcipiger-flavissimus-view-3.jpg'), ratio: 500/477,
    title: "Forcipiger_flavissimus_in_kona.jpg", author: "Brocken Inaglory",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Monocirrhus polyacanthus': {
    image: require('../../assets/reference/monocirrhus-polyacanthus-view-3.jpg'), ratio: 500/333,
    title: "Monocirrhus_polyacanthus_02.jpg", author: "myself",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Paracirrhites forsteri': {
    image: require('../../assets/reference/paracirrhites-forsteri-view-3.jpg'), ratio: 500/342,
    title: "Blackside_Hawkfish_Paracirrhites_forsteri_(7944158124).jpg", author: "Bernard DUPONT from FRANCE",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Tropheus duboisi': {
    image: require('../../assets/reference/tropheus-duboisi-view-3.jpg'), ratio: 500/375,
    title: "Tropheus_duboisi_by_Alexander_Langer.jpg", author: "Alexander Langer",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Cynarina lacrymalis': {
    image: require('../../assets/reference/cynarina-lacrymalis-view-3.jpg'), ratio: 500/500,
    title: "Coral_(Cynarina_lacrymalis),_Zanzíbar,_Tanzania,_2024-06-01,_DD_26.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus achilles': {
    image: require('../../assets/reference/acanthurus-achilles-view-3.jpg'), ratio: 500/333,
    title: "Acanthurus_achilles_352489336.jpg", author: "cello caruso-turiello",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthurus leucosternon': {
    image: require('../../assets/reference/acanthurus-leucosternon-view-3.jpg'), ratio: 500/333,
    title: "Pez_cirujano_azul_cielo_(Acanthurus_leucosternon),_Zanzíbar,_Tanzania,_2024-05-29,_DD_31.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus coeruleus': {
    image: require('../../assets/reference/acanthurus-coeruleus-view-3.jpg'), ratio: 500/517,
    title: "Acanthurus_coeruleus_(blue_tang)_(San_Salvador_Island,_Bahamas)_5_(15962615858).jpg", author: "James St. John",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Acanthurus pyroferus': {
    image: require('../../assets/reference/acanthurus-pyroferus-view-3.jpg'), ratio: 500/375,
    title: "Acanthurus_pyroferus_Juvenil_(cropped).jpg", author: "Rick Stuart-Smith / Reef life Survey",
    license: 'CC BY 3.0', terms: 'https://creativecommons.org/licenses/by/3.0',
  },
  'Acanthurus lineatus': {
    image: require('../../assets/reference/acanthurus-lineatus-view-3.jpg'), ratio: 500/375,
    title: "Acanthurus_lineatus,_Kisite,_Lungalunga,_KE-KW,_KE_imported_from_iNaturalist_photo_28716595.jpg", author: "(c) Ewout Knoester, some rights reserved (CC BY-SA)",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Acanthurus japonicus': {
    image: require('../../assets/reference/acanthurus-japonicus-view-3.jpg'), ratio: 500/281,
    title: "Acanthurus_japonicus.jpg", author: "Divervincent",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Acanthurus nigrofuscus': {
    image: require('../../assets/reference/acanthurus-nigrofuscus-view-3.jpg'), ratio: 500/281,
    title: "Acanthurus_nigrofuscus_501753049.jpg", author: "Thomas Irvine",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Acanthurus nigricauda': {
    image: require('../../assets/reference/acanthurus-nigricauda-view-3.jpg'), ratio: 500/295,
    title: "Blackstreak_Surgeonfish_-_Acanthurus_nigricauda.jpg", author: "Francois Libert",
    license: 'CC BY-SA 2.0', terms: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  'Allogalathea elegans': {
    image: require('../../assets/reference/allogalathea-elegans-view-3.jpg'), ratio: 500/333,
    title: "Allogalathea_elegans_2.jpg", author: "Eliot Ferguson",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Astropyga radiata': {
    image: require('../../assets/reference/astropyga-radiata-view-3.jpg'), ratio: 500/375,
    title: "Astropyga_radiata,_black_and_red.JPG", author: "FredD",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Anableps anableps': {
    image: require('../../assets/reference/anableps-anableps-view-3.jpg'), ratio: 500/342,
    title: "Anableps_anableps_(largescale_four-eyed_fish)_1_(15100040783).jpg", author: "James St. John",
    license: 'CC BY 2.0', terms: 'https://creativecommons.org/licenses/by/2.0',
  },
  'Arothron meleagris': {
    image: require('../../assets/reference/arothron-meleagris-view-3.jpg'), ratio: 500/333,
    title: "Botete_negro_(Arothron_meleagris),_Cabo_Pulmo,_Baja_California,_México,_2024-12-19,_DD_09.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Arothron immaculatus': {
    image: require('../../assets/reference/arothron-immaculatus-view-3.jpg'), ratio: 500/375,
    title: "Arothron_immaculatus_280554504.jpg", author: "Ewout Knoester",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Anisotremus virginicus': {
    image: require('../../assets/reference/anisotremus-virginicus-view-3.jpg'), ratio: 500/421,
    title: "Anisotremus_virginicus_photo.jpg", author: "cralize",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  'Apistogramma agassizii': {
    image: require('../../assets/reference/apistogramma-agassizii-view-3.jpg'), ratio: 500/375,
    title: "Apistogramma_agassizii_(Wroclaw_zoo)-2.JPG", author: "Guérin Nicolas ( messages )",
    license: 'CC BY-SA 3.0', terms: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'Bodianus axillaris': {
    image: require('../../assets/reference/bodianus-axillaris-view-3.jpg'), ratio: 500/333,
    title: "Pez_puerco_de_axilas_moteadas_(Bodianus_axillaris),_Mahé,_Seychelles,_2025-09-10,_DD_176.jpg", author: "Diego Delso",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cabomba aquatica': {
    image: require('../../assets/reference/cabomba-aquatica-view-3.jpg'), ratio: 500/667,
    title: "Cabomba_aquatica_at_Sharjah.jpg", author: "Ranjith-chemmad",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Ceratophyllum demersum': {
    image: require('../../assets/reference/ceratophyllum-demersum-view-3.jpg'), ratio: 500/467,
    title: "Ceratophyllum_demersum_s._str._sl3.jpg", author: "Stefan.lefnaer",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'Cephalopholis formosa': {
    image: require('../../assets/reference/cephalopholis-formosa-view-3.jpg'), ratio: 500/375,
    title: "Cephalopholis_formosa_326872457.jpg", author: "portioid",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cephalopholis urodeta': {
    image: require('../../assets/reference/cephalopholis-urodeta-view-3.jpg'), ratio: 500/311,
    title: "Cephalopholis_urodeta_523286484.jpg", author: "Bernard DUPONT",
    license: 'CC BY 4.0', terms: 'https://creativecommons.org/licenses/by/4.0',
  },
  'Cetoscarus bicolor': {
    image: require('../../assets/reference/cetoscarus-bicolor-view-3.jpg'), ratio: 500/301,
    title: "Zweifarben-Papageifisch_(Cetoscarus_bicolor)_im_Roten_Meer_DSCF4008WI.jpg", author: "Kora27",
    license: 'CC BY-SA 4.0', terms: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  },
];

export function viewsFor(species: string): Credit[] {
  return [photos, ...additionalViews].map(set => set[species]).filter((credit): credit is Credit => !!credit);
}
