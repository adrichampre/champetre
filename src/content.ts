// Tous les textes du site. Chaque texte est donné en français puis en anglais.

/** Adresse affichée sur le site et utilisée par le bouton de secours (adresse de test). */
export const CONTACT_EMAIL = 'adrien.champredonde@gmail.com';
/**
 * Clé Web3Forms (publique par conception). Elle détermine l'adresse qui reçoit les demandes :
 * pour changer de destinataire, créer une nouvelle clé sur https://web3forms.com avec la nouvelle adresse.
 */
export const WEB3FORMS_KEY = '1ac0d389-0f18-4a39-a421-b6ca9fc11881';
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

export const credits: Record<string, { title: Pair; author: string; licence: string; licenceUrl: string; source: string }> = {
  'aubrac-plateau': {
    title: ['Vaches sur le plateau (accueil)', 'Cattle on the plateau (home page)'],
    author: 'Pline', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Plateau-de-l%27Aubrac-pres-de-Rieutort-DSC_0751.jpg',
  },
  'aubrac-buron': {
    title: ['Troupeau près d’un buron', 'Herd near a buron'],
    author: 'Wikimedia Commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Aubrac,_cows_near_a_buron.jpg',
  },
  'aubrac-cascade': {
    title: ['Cascade du Déroc', 'Déroc waterfall'],
    author: 'Rémih', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Cascade_du_D%C3%A9roc.jpg',
  },
  'aubrac-lac': {
    title: ['Lac de Saint-Andéol', 'Lake Saint-Andéol'],
    author: 'Krzysztof Golik', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Lac_de_Saint-And%C3%A9ol_02.jpg',
  },
  'aubrac-hiver': {
    title: ['Route des lacs en hiver', 'Lake road in winter'],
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
  rating: { score: Pair; sources: Pair };
  /** Prix indicatif relevé sur les annonces, puis conditions pratiques. */
  price: { headline: Pair; details: Pair[] };
  rooms?: [place: Pair, content: Pair][];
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
    cover: 'gite-jardin',
    capacity: 10,
    rating: {
      score: ['5', '5'],
      sources: [
        'sur 52 avis Airbnb et 17 avis Gîtes de France (décembre 2026)',
        'from 52 Airbnb reviews and 17 Gîtes de France reviews (December 2026)',
      ],
    },
    price: {
      headline: ['À partir de 932 € la semaine', 'From €932 per week'],
      details: [
        ['Week-end : par exemple 676 € les 2 nuits pour 10 personnes, du 4 au 6 juin 2027', 'Weekend: for example €676 for 2 nights for 10 guests, 4 to 6 June 2027'],
        ['Chauffage, électricité, draps, linge de toilette et de table compris', 'Heating, electricity, bed linen, towels and table linen included'],
        ['Ménage de fin de séjour : 70 €, à régler sur place', 'End-of-stay cleaning: €70, paid on site'],
        ['Arrivée à partir de 16 h, départ avant 11 h', 'Check-in from 4 pm, check-out before 11 am'],
      ],
    },
    rooms: [
      [['Rez-de-chaussée', 'Ground floor'], ['Séjour, cuisine, salon, WC, buanderie', 'Dining room, kitchen, living room, toilet, laundry room']],
      [['1er étage', 'First floor'], ["Une chambre avec un lit de 160 cm, salle d'eau et WC", 'One bedroom with a 160 cm bed, shower room and toilet']],
      [['2e étage', 'Second floor'], ['Une chambre avec un lit de 140 cm', 'One bedroom with a 140 cm bed']],
      [['2e étage', 'Second floor'], ['Une chambre avec deux lits de 90 cm', 'One bedroom with two 90 cm beds']],
      [['2e étage', 'Second floor'], ['Une chambre avec un lit de 160 cm, un lit de 90 cm, un lavabo et une mezzanine avec deux lits de 90 cm', 'One bedroom with a 160 cm bed, a 90 cm bed, a washbasin and a mezzanine with two 90 cm beds']],
      [['Palier', 'Landing'], ["Une salle d'eau et un WC séparé", 'A shower room and a separate toilet']],
    ],
    facts: [
      [['Voyageurs', 'Guests'], ['10', '10']],
      [['Chambres', 'Bedrooms'], ['4', '4']],
      [['Lits', 'Beds'], ['8', '8']],
      [['Salles de bain', 'Bathrooms'], ['2,5', '2.5']],
      [['Surface', 'Floor area'], ['110 m²', '110 m²']],
      [['Gîtes de France', 'Gîtes de France'], ['3 épis', '3 épis']],
    ],
    summary: [
      'Une maison de pierre au village de Nasbinals, avec les commerces à pied.',
      'A stone house in the village of Nasbinals, with shops within walking distance.',
    ],
    description: [
      'Un gîte de caractère rénové avec des matériaux du pays, chaleureux et décoré avec soin. Pour se retrouver en famille ou entre amis, avec de nombreux départs de randonnée.',
      'A characterful house renovated with local materials, warm and carefully decorated. A place for family or friends to get together, with many walking trails nearby.',
    ],
    // Ordre pensé pour la grille : les rangs 1 et 2 de chaque groupe de 5 s'affichent en grand.
    photos: [
      ['gite-facade', ['La maison et sa terrasse couverte', 'The house and its covered terrace']],
      ['gite-terrasse', ['La terrasse couverte', 'Covered terrace']],
      ['gite-transats', ['Le jardin', 'The garden']],
      ['gite-salon', ['Le salon et son poêle', 'Living room with stove']],
      ['gite-salon-tv', ['Le coin télévision', 'TV corner']],
      ['gite-sejour', ['Du salon à la salle à manger', 'From living room to dining room']],
      ['gite-salle-a-manger', ['La table et la cuisine', 'Table and kitchen']],
      ['gite-table', ['La salle à manger', 'Dining room']],
      ['gite-salon-vers-table', ['Entre salon et salle à manger', 'Between living and dining rooms']],
      ['gite-cuisine', ['La cuisine', 'Kitchen']],
      ['gite-chambre-automne', ["Chambre « Un soir d'automne »", '“Autumn evening” bedroom']],
      ['gite-chambre-automne-2', ["La chambre et sa salle d'eau", 'Bedroom and en-suite']],
      ['gite-salle-d-eau', ["Salle d'eau attenante", 'En-suite shower room']],
      ['gite-porte-automne', ["Entrée de la chambre « Un soir d'automne »", 'Entrance to the “Autumn evening” bedroom']],
      ['gite-chambre-rose', ['La chambre rose', 'Pink bedroom']],
      ['gite-chambre-jumeaux', ['Chambre à deux lits', 'Twin bedroom']],
      ['gite-chambre-mezzanine', ['Grande chambre avec mezzanine', 'Large bedroom with mezzanine']],
      ['gite-chambre-mezzanine-2', ['Lit double et lit simple', 'Double and single bed']],
      ['gite-mezzanine', ['La mezzanine', 'Mezzanine']],
      ['gite-salle-d-eau-2', ["Deuxième salle d'eau", 'Second shower room']],
    ],
    amenities: [
      [['Cuisine', 'Kitchen'], [['Cuisine équipée', 'Fitted kitchen'], ['Lave-vaisselle', 'Dishwasher'], ['Micro-ondes et congélateur', 'Microwave and freezer'], ['Appareil à raclette pour 8', 'Raclette machine for 8']]],
      [['Confort', 'Comfort'], [['Poêle à bois et chauffage central', 'Wood stove and central heating'], ['Wi-Fi', 'Wi-Fi'], ['Télévision et lecteur DVD', 'TV and DVD player'], ['Lave-linge et sèche-linge', 'Washer and dryer']]],
      [['Dehors', 'Outdoors'], [['Cour fermée et terrasse couverte', 'Enclosed yard and covered terrace'], ['Barbecue et salon de jardin', 'Barbecue and garden furniture'], ['Stationnement gratuit sur place', 'Free on-site parking'], ['Animaux acceptés', 'Pets welcome']]],
      [['En famille', 'For families'], [['Table de ping-pong, baby-foot', 'Table tennis, table football'], ['Lego et jeux de société', 'Lego and board games'], ['Lit parapluie, chaise haute, baignoire bébé', 'Travel cot, high chair, baby bath']]],
    ],
  },
  ferme: {
    slug: 'ferme',
    name: ['Le gîte à la ferme', 'The farm flat'],
    cover: 'ferme-maison',
    capacity: 2,
    rating: {
      score: ['4,97', '4.97'],
      sources: ['sur 152 avis Airbnb (décembre 2026)', 'from 152 Airbnb reviews (December 2026)'],
    },
    price: {
      headline: ['Par exemple 157 € les 2 nuits', 'For example €157 for 2 nights'],
      details: [
        ['Exemple relevé pour 2 personnes, du 4 au 6 juin 2027', 'Example for 2 guests, 4 to 6 June 2027'],
        ['Linge de lit et de toilette compris', 'Bed linen and towels included'],
        ['Arrivée entre 15 h et 21 h, départ avant 11 h', 'Check-in from 3 pm to 9 pm, check-out before 11 am'],
      ],
    },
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
