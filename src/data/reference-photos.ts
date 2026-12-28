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
}
