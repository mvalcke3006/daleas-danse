// Les trois « sites » Daléas. Chacun a son nom, sa couleur, son menu et ses contacts.
// Les images de menu renvoient aux clés de src/data/images.ts.

import { site } from './site';

export type BrandKey = 'danse' | 'espace' | 'location';

export type NavItem = { label: string; href: string; img: string; quick?: boolean };
export type Contact = { label: string; value: string; href: string };

export type Brand = {
  key: BrandKey;
  name: string;
  tagline: string;
  pitch: string;
  home: string;
  accent: string;
  homeImg: string;
  nav: NavItem[];
  contacts: Contact[];
  footerLead: [string, string];
  contactsLabel: string;
};

const tel = (p: string) => `tel:+33${p.replace(/\s/g, '').slice(1)}`;
const sms = (p: string) => `sms:+33${p.replace(/\s/g, '').slice(1)}`;

export const brands: Record<BrandKey, Brand> = {
  danse: {
    key: 'danse',
    name: 'Daléas Danse',
    tagline: 'École de danse',
    pitch: 'L’école de Diane et Delphine depuis 1965 : Modern’Jazz, Moderne, classe chorégraphique, stages et yoga.',
    home: '/danse/',
    accent: '#88186b',
    homeImg: 'gala',
    nav: [
      { label: 'L’école', href: '/ecole/', img: 'eveil', quick: true },
      { label: 'Horaires', href: '/horaires/', img: 'studioClass', quick: true },
      { label: 'Tarifs', href: '/daleas-danse-annecy-tarifs/', img: 'sp2', quick: true },
      { label: 'Stages', href: '/stages/', img: 'alain', quick: true },
      { label: 'Yoga', href: '/yoga-annecy/', img: 'yoga' },
      { label: 'Galerie', href: '/galerie/', img: 'sp5', quick: true },
      { label: 'Contact', href: '/contact-tel/', img: 'team', quick: true },
    ],
    contacts: site.teachers.map((t) => ({ label: t.name, value: t.phone, href: tel(t.phone) })),
    contactsLabel: 'Cours & stages',
    footerLead: ['Une question ?', 'Un appel suffit.'],
  },
  espace: {
    key: 'espace',
    name: 'Espace Daléas',
    tagline: 'Lieu de pratiques',
    pitch: 'Pilates, Feldenkrais, Tai Chi, Biodanza, yoga… avec les professeurs qui enseignent dans nos studios.',
    home: '/espace-daleas/',
    accent: '#88186b',
    homeImg: 'ecoleAdultes',
    nav: [
      { label: 'Les professeurs', href: '/espace-daleas/professeurs/', img: 'ecoleAdultes', quick: true },
      { label: 'Planning', href: '/espace-daleas/planning/', img: 'adultes', quick: true },
      { label: 'Le lieu', href: '/espace-daleas/le-lieu/', img: 'salle1', quick: true },
      { label: 'Contact', href: '/espace-daleas/contact/', img: 'team', quick: true },
    ],
    contacts: [
      { label: 'Accueil', value: site.rentalPhone, href: tel(site.rentalPhone) },
      { label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
    ],
    contactsLabel: 'Joindre l’Espace',
    footerLead: ['Un lieu,', 'plusieurs pratiques.'],
  },
  location: {
    key: 'location',
    name: 'Daléas Location',
    tagline: 'Location de salles',
    pitch: 'Trois studios à louer en plein centre d’Annecy, à l’heure ou le temps d’un week-end.',
    home: '/espace-daleas-location-de-salles-annecy/',
    accent: '#88186b',
    homeImg: 'salle1',
    nav: [
      { label: 'Les salles', href: '/location/salles/', img: 'salle1', quick: true },
      { label: 'Tarifs', href: '/location/tarifs/', img: 'studioClass', quick: true },
      { label: 'Réserver', href: '/location/reservation/', img: 'atelier', quick: true },
    ],
    contacts: [
      { label: 'Appeler', value: site.rentalPhone, href: tel(site.rentalPhone) },
      { label: 'SMS', value: site.rentalPhone, href: sms(site.rentalPhone) },
      { label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
    ],
    contactsLabel: 'Réservations',
    footerLead: ['Un studio libre ?', 'Un appel ou un SMS suffit.'],
  },
};

export const brandList = [brands.danse, brands.espace, brands.location];

// Location : mêmes tarifs quelle que soit la salle.
export const rental = {
  hourly: { price: 25, label: 'À l’heure', note: 'Matin, après-midi ou soirée' },
  weekend: [
    { label: '½ journée', when: 'Matin', price: 80 },
    { label: 'Soirée', when: '18h – 23h', price: 100 },
    { label: 'Journée', when: '9h – 18h', price: 130 },
  ],
};

// Les 3 studios. Surfaces, équipements et photos À CONFIRMER avec Maryse.
export type Room = {
  slug: string;
  name: string;
  surface?: string;
  capacity?: string;
  features: string[];
  img: string;
  gallery: string[];
  pos?: string;
  todo?: boolean;
};

export const rooms: Room[] = [
  {
    slug: 'studio-1',
    name: 'Studio 1',
    features: ['Parquet de danse', 'Miroirs', 'Sonorisation'],
    img: 'salle1',
    gallery: ['salle1', 'studioClass', 'adultes'],
    todo: true,
  },
  {
    slug: 'studio-2',
    name: 'Studio 2',
    features: ['Parquet de danse', 'Miroirs', 'Sonorisation'],
    img: 'studioClass',
    gallery: ['studioClass', 'ados', 'jazz'],
    pos: '70% 50%',
    todo: true,
  },
  {
    slug: 'studio-3',
    name: 'Studio 3',
    features: ['Parquet de danse', 'Miroirs', 'Sonorisation'],
    img: 'adultes',
    gallery: ['adultes', 'yoga', 'eveil'],
    todo: true,
  },
];

// Les professeurs de l'Espace Daléas : les AUTRES profs de la maison.
// Diane, Delphine (danse) et Maryse (yoga) sont sur le site Daléas Danse, pas ici.
// Remplacer les fiches « todo » par les vrais profs.
export type Day = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi';
export type TClass = { day: Day; start: string; end: string; title: string };
export type Teacher = {
  slug: string;
  name: string;
  org?: string;
  discipline: string;
  short: string;
  bio: string[];
  classes: TClass[];
  prices?: string;
  img?: string;
  pos?: string;
  phone?: string;
  email?: string;
  site?: string;
  href?: string;
  link?: { label: string; href: string };
  check?: string; // ce qui reste à vérifier avec Maryse / le prof
  todo?: boolean;
};

// Infos trouvées sur les sites publics des profs (déc. 2026). À VALIDER avec Maryse
// et avec chaque prof avant mise en ligne (accord pour apparaître, photo, horaires).
export const teachers: Teacher[] = [
  {
    slug: 'nathalie-jame',
    name: 'Nathalie Jame',
    org: 'NJ Pilates',
    discipline: 'Pilates',
    short: 'Cours de Pilates en petits groupes (8 élèves maximum), du niveau doux à intermédiaire dynamique.',
    bio: [
      'Professeure de Pilates diplômée (maîtrise STAPS, formation Pilates sur tapis et sur machines), Nathalie Jame met l’accent sur la respiration et la rééducation.',
      'Ses cours ont lieu dans la grande salle lumineuse de l’Espace, sur inscription.',
    ],
    classes: [
      { day: 'lundi', start: '09h00', end: '10h00', title: 'Pilates intermédiaire' },
      { day: 'lundi', start: '10h15', end: '11h15', title: 'Pilates doux' },
      { day: 'lundi', start: '12h30', end: '13h30', title: 'Pilates intermédiaire dynamique' },
      { day: 'mardi', start: '09h00', end: '10h00', title: 'Pilates intermédiaire' },
      { day: 'mardi', start: '10h15', end: '11h15', title: 'Pilates intermédiaire' },
      { day: 'mardi', start: '12h30', end: '13h30', title: 'Pilates intermédiaire dynamique' },
      { day: 'jeudi', start: '09h00', end: '10h00', title: 'Pilates intermédiaire' },
      { day: 'jeudi', start: '10h15', end: '11h15', title: 'Pilates doux' },
    ],
    prices: 'Année 600 € (37 séances), ou au trimestre.',
    phone: '06 14 74 07 60',
    site: 'https://njpilates.fr/',
  },
  {
    slug: 'claire-chanet',
    name: 'Claire Chanet',
    discipline: 'Feldenkrais',
    short: 'La « prise de conscience par le mouvement » : repérer et relâcher ses tensions par l’attention au corps.',
    bio: [
      'Claire Chanet enseigne la méthode Feldenkrais : des mouvements doux, guidés par la voix, pour mieux sentir son corps et réguler son tonus.',
      'Cours hebdomadaires hors vacances scolaires, cours d’essai possible.',
    ],
    classes: [
      { day: 'lundi', start: '10h30', end: '11h30', title: 'Feldenkrais' },
      { day: 'mardi', start: '13h45', end: '14h45', title: 'Feldenkrais' },
    ],
    prices: 'Année 395 € (32 séances), séance 18 €, essai 10 €.',
    phone: '06 82 44 12 73',
    email: 'claire.chanet@gmail.com',
    site: 'https://www.clairechanet.com/',
  },
  {
    slug: 'alain-pardigon',
    name: 'Alain Pardigon',
    org: 'Art du Chi',
    discipline: 'Tai Chi & Qi Gong',
    short: 'Tai Chi et Qi Gong pour débutants : se relier à son énergie, au souffle et à la méditation.',
    bio: [
      'Alain Pardigon anime à l’Espace le cours débutant de l’Art du Chi, école d’arts énergétiques chinois.',
      'Cours d’essai libre en septembre, inscription à l’année ou au trimestre.',
    ],
    classes: [{ day: 'mardi', start: '10h15', end: '11h45', title: 'Tai Chi & Qi Gong débutant' }],
    prices: 'Année 340 € (30 cours), essai gratuit.',
    phone: '06 17 70 70 83',
    email: 'alainpardigon@protonmail.com',
    site: 'https://www.artduchi-alpesbourgogne.com/',
  },
  {
    slug: 'veronique-foure',
    name: 'Véronique Fouré',
    discipline: 'Biodanza',
    short: 'Une danse libre et joyeuse qui relie à soi et aux autres, sans aucun prérequis.',
    bio: [
      'Facilitatrice Biodanza et co-directrice de l’École Biodanza de Genève, Véronique Fouré anime un groupe hebdomadaire à l’Espace.',
      'Aucune technique de danse n’est nécessaire : on vient comme on est.',
    ],
    classes: [{ day: 'lundi', start: '20h30', end: '22h15', title: 'Biodanza' }],
    prices: 'De 14 € à 20 € le cours selon la formule.',
    email: 'info@veroniquefoure.com',
    site: 'https://veroniquefoure.com/biodanza/',
  },
  {
    slug: 'claire-burnet',
    name: 'Claire Burnet',
    org: 'Somato Yoga',
    discipline: 'Yoga & danse-expression',
    short: 'Yoga et danse-expression, une danse libre guidée par un thème à chaque séance.',
    bio: [
      'Professeure de danse diplômée d’État, ancienne danseuse professionnelle, professeure de yoga et psycho-somatothérapeute, Claire Burnet anime l’association Somato Yoga.',
      'La danse-expression, qu’elle enseigne depuis 1990, est ouverte à toutes et tous, sans technique requise.',
    ],
    classes: [
      { day: 'mercredi', start: '18h20', end: '19h30', title: 'Yoga' },
      { day: 'jeudi', start: '12h20', end: '13h30', title: 'Yoga' },
      { day: 'jeudi', start: '18h15', end: '19h15', title: 'Danse-expression' },
      { day: 'jeudi', start: '19h30', end: '20h55', title: 'Yoga' },
    ],
    prices: 'Cours à l’unité 20 €, carte 10 cours, forfaits annuels.',
    phone: '06 11 04 27 28',
    site: 'https://www.somato-yoga-annecy.com/',
    check: 'Horaires de la saison 2025-2026 : à confirmer pour 2026-2027.',
  },
  {
    slug: 'cap-annecy-yoga',
    name: 'Cap Annecy Yoga',
    discipline: 'Yoga',
    short: 'Yoga pour tous, sans réservation ni engagement.',
    bio: ['Cours collectifs de yoga ouverts à tous, sans forfait ni engagement, cours d’essai gratuit.'],
    classes: [{ day: 'jeudi', start: '18h30', end: '19h30', title: 'Yoga pour tous' }],
    prices: 'Essai gratuit, puis 10 € le cours.',
    phone: '06 33 61 55 79',
    email: 'capannecy@gmail.com',
    site: 'https://www.cap-annecy-yoga.fr/',
    check: 'Site non mis à jour depuis 2021 : vérifier que le cours existe toujours.',
  },
  {
    slug: 'clement-moreau',
    name: 'Clément Moreau',
    org: 'La Voie du Phoenix',
    discipline: 'Kundalini yoga & méditation',
    short: 'Ateliers ponctuels : Kundalini yoga, fascias, méditation et gongs.',
    bio: [
      'Clément Moreau propose à l’Espace des ateliers de trois heures mêlant Kundalini yoga, travail des fascias, méditation et bain de gongs.',
      'Prochain atelier annoncé : dimanche 14 février 2027, de 9h à 12h.',
    ],
    classes: [],
    prices: 'Atelier 50 € (tarif solidaire 40 €).',
    phone: '06 58 16 65 23',
    email: 'cm.lavoieduphoenix@gmail.com',
    site: 'https://lavoieduphoenix.fr/',
  },
];

export const teacherUrl = (t: Teacher) => t.href ?? `/espace-daleas/professeurs/${t.slug}/`;
export const roomUrl = (r: Room) => `/location/salles/${r.slug}/`;
