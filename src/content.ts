// Tous les textes du site. Chaque texte est donné en français puis en anglais.

/** Destinataire des demandes de réservation (adresse de test). */
export const CONTACT_EMAIL = 'adrien.champredonde@gmail.com';
export const CONTACT_PHONE = '+33 6 45 36 26 08';
/** Passer à true une fois le site complet, pour qu'il apparaisse dans Google. */
export const INDEXABLE = false;

export const BRAND = "Champ'hêtre en Aubrac";

export type Lang = 'fr' | 'en';
export type Slug = 'index' | 'gite' | 'ferme' | 'decouvrir' | 'reserver' | 'mentions';

export const translator = (lang: Lang) => (fr: string, en: string) => (lang === 'fr' ? fr : en);

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (lang: Lang, slug: Slug) => `${base}${lang === 'en' ? 'en/' : ''}${slug}.html`;
export const asset = (path: string) => `${base}${path}`;

export const nav: { slug: Slug; fr: string; en: string }[] = [
  { slug: 'gite', fr: 'Le gîte', en: 'The house' },
  { slug: 'ferme', fr: 'À la ferme', en: 'On the farm' },
  { slug: 'decouvrir', fr: "L'Aubrac", en: 'Aubrac' },
];

export const credits: Record<string, { author: string; licence: string; licenceUrl: string; source: string }> = {
  'aubrac-plateau': {
    author: 'Pline', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Plateau-de-l%27Aubrac-pres-de-Rieutort-DSC_0751.jpg',
  },
  'aubrac-buron': {
    author: 'Wikimedia Commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Aubrac,_cows_near_a_buron.jpg',
  },
  'aubrac-cascade': {
    author: 'Rémih', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Cascade_du_D%C3%A9roc.jpg',
  },
  'aubrac-lac': {
    author: 'Krzysztof Golik', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Lac_de_Saint-And%C3%A9ol_02.jpg',
  },
  'aubrac-hiver': {
    author: 'Jmp48', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Route_des_lacs.jpg',
  },
};

type Pair = [fr: string, en: string];

export type Rental = {
  slug: 'gite' | 'ferme';
  name: Pair;
  cover: string;
  capacity: number;
  rating: { score: Pair; reviews: number };
  facts: [label: Pair, value: Pair][];
  summary: Pair;
  description: Pair;
  photos: [file: string, caption: Pair][];
  amenities: [group: Pair, items: Pair[]][];
};

export const rentals: Record<'gite' | 'ferme', Rental> = {
  gite: {
    slug: 'gite',
    name: ["Gîte Champ'hêtre", "Champ'hêtre house"],
    cover: 'gite-facade',
    capacity: 10,
    rating: { score: ['5', '5'], reviews: 52 },
    facts: [
      [['Voyageurs', 'Guests'], ['10', '10']],
      [['Chambres', 'Bedrooms'], ['4', '4']],
      [['Lits', 'Beds'], ['8', '8']],
      [['Salles de bain', 'Bathrooms'], ['2,5', '2.5']],
    ],
    summary: [
      'Une maison de pierre au village de Nasbinals, avec les commerces à pied.',
      'A stone house in the village of Nasbinals, with shops within walking distance.',
    ],
    description: [
      'Un gîte de caractère rénové avec des matériaux du pays, chaleureux et décoré avec soin. Pour se retrouver en famille ou entre amis, avec de nombreux départs de randonnée.',
      'A characterful house renovated with local materials, warm and carefully decorated. A place for family or friends to get together, with many walking trails nearby.',
    ],
    photos: [
      ['gite-salon', ['Le salon et son poêle', 'Living room with stove']],
      ['gite-salle-a-manger', ['La salle à manger', 'Dining room']],
      ['gite-cuisine', ['La cuisine', 'Kitchen']],
      ['gite-sejour', ['Du salon à la cuisine', 'From living room to kitchen']],
      ['gite-table', ['La grande table', 'The long table']],
      ['gite-chambre-automne', ["Chambre « Un soir d'automne »", '“Autumn evening” bedroom']],
      ['gite-chambre-automne-2', ['Lit double', 'Double bed']],
      ['gite-salle-d-eau', ["Salle d'eau attenante", 'En-suite shower room']],
      ['gite-chambre-jumeaux', ['Chambre à deux lits', 'Twin bedroom']],
      ['gite-chambre-mezzanine', ['Grande chambre avec mezzanine', 'Large bedroom with mezzanine']],
      ['gite-chambre-mezzanine-2', ['Lit double et lit simple', 'Double and single bed']],
      ['gite-mezzanine', ['La mezzanine', 'Mezzanine']],
      ['gite-chambre-rose', ['La chambre rose', 'Pink bedroom']],
      ['gite-terrasse', ["L'abri extérieur", 'Covered outdoor seating']],
      ['gite-vue', ['Vue depuis le gîte, en hiver', 'Winter view from the house']],
    ],
    amenities: [
      [['Cuisine', 'Kitchen'], [['Cuisine équipée', 'Fitted kitchen'], ['Appareil à raclette pour 8', 'Raclette machine for 8']]],
      [['Confort', 'Comfort'], [['Wi-Fi', 'Wi-Fi'], ['Télévision', 'TV'], ['Lave-linge et sèche-linge', 'Washer and dryer']]],
      [['Dehors', 'Outdoors'], [['Jardin et patio', 'Garden and patio'], ['Stationnement gratuit sur place', 'Free on-site parking'], ['Animaux acceptés', 'Pets welcome']]],
      [['En famille', 'For families'], [['Table de ping-pong, baby-foot', 'Table tennis, table football'], ['Lego et jeux de société', 'Lego and board games'], ['Lit parapluie, chaise haute, baignoire bébé', 'Travel cot, high chair, baby bath']]],
    ],
  },
  ferme: {
    slug: 'ferme',
    name: ['Le gîte à la ferme', 'The farm flat'],
    cover: 'ferme-maison',
    capacity: 2,
    rating: { score: ['4,97', '4.97'], reviews: 152 },
    facts: [
      [['Voyageurs', 'Guests'], ['2', '2']],
      [['Lit double', 'Double bed'], ['160 cm', '160 cm']],
      [['Altitude', 'Altitude'], ['1 200 m', '1,200 m']],
      [['Nasbinals', 'Nasbinals'], ['à 4 km', '4 km']],
    ],
    summary: [
      'Un deux-pièces de plain-pied au cœur de notre exploitation, au calme.',
      'A two-room flat on one level in the heart of our farm, away from the noise.',
    ],
    description: [
      "Un deux-pièces indépendant : une chambre, une salle d'eau, un coin cuisine, un salon et une terrasse privée. Le linge de lit et de toilette est fourni.",
      'A self-contained two-room flat: bedroom, shower room, kitchenette, sitting area and private terrace. Bed linen and towels are provided.',
    ],
    photos: [
      ['ferme-chambre', ['La chambre', 'Bedroom']],
      ['ferme-salon', ['Le salon et le coin cuisine', 'Sitting area and kitchenette']],
      ['ferme-salle-d-eau', ["La salle d'eau", 'Shower room']],
      ['ferme-maison', ['La maison et son jardin', 'House and garden']],
      ['ferme-vue-aerienne', ['La ferme vue du ciel', 'The farm from above']],
      ['ferme-cascade', ['La cascade du Déroc vue du ciel', 'Déroc waterfall from above']],
    ],
    amenities: [
      [['Le logement', 'The flat'], [['Entrée indépendante', 'Private entrance'], ['Coin cuisine', 'Kitchenette']]],
      [['Confort', 'Comfort'], [['Wi-Fi', 'Wi-Fi'], ['Télévision', 'TV'], ['Lave-linge', 'Washing machine'], ['Sèche-cheveux', 'Hair dryer']]],
      [['Dehors', 'Outdoors'], [['Jardin et chaises longues', 'Garden and deckchairs'], ['Stationnement gratuit sur place', 'Free on-site parking'], ['Animaux acceptés', 'Pets welcome']]],
    ],
  },
};
