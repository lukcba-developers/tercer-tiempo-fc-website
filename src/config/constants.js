// Contact Information
export const CONTACT = {
  WHATSAPP: '5493512345678',
  WHATSAPP_DISPLAY: '+54 9 351 234-5678',
  EMAIL: 'info@tercertiempofc.com',
  ADDRESS: 'Despeñaderos, Córdoba, Argentina',
};

// Social Media Links
export const SOCIAL_MEDIA = {
  INSTAGRAM: 'https://instagram.com/tercertiempofc',
  FACEBOOK: 'https://facebook.com/tercertiempofc',
  YOUTUBE: 'https://youtube.com/@tercertiempofc',
  TWITTER: 'https://twitter.com/tercertiempofc',
};

// Routes
export const ROUTES = {
  HOME: '/',
  CALENDARIO: '/calendario',
  CONTACTO: '/contacto',
  PICADOS: '/picados',
};

// Stadium Information
export const STADIUM_INFO = {
  NAME: 'La Gran 7 [Complejo Tribunales]',
  LOCATION: 'Córdoba Capital',
  GOOGLE_MAPS_URL: 'https://www.google.com/maps/place/La+Gran+7',
  GAME_TIME: '20:00',
  GAME_DAY: 'Sábados',
};

// Navigation Items
export const NAV_ITEMS = [
  { id: 1, label: 'Inicio', href: '/', isRoute: true },
  { id: 2, label: 'La Banda', href: '#team', isRoute: false },
  { id: 3, label: 'Calendario', href: '/calendario', isRoute: true },
  { id: 4, label: 'Dale una Mano', href: '#donations', isRoute: false, special: true },
  { id: 5, label: 'Los que Bancan', href: '#sponsors', isRoute: false },
  { id: 6, label: 'Novedades', href: '#news', isRoute: false },
  { id: 7, label: 'Hablemos', href: '/contacto', isRoute: true },
];

// Donation Tiers
export const DONATION_TIERS = [
  {
    id: 1,
    name: 'Hincha de Corazón',
    amount: 500,
    icon: '💚',
    benefits: [
      'Sticker del club',
      'Shoutout en redes',
      'Nuestro agradecimiento eterno'
    ],
  },
  {
    id: 2,
    name: 'Socio Activo',
    amount: 1500,
    icon: '⭐',
    benefits: [
      'Todo lo anterior',
      'Remera oficial del club',
      'Invitación a partidos amistosos',
      'Acceso al grupo de WhatsApp'
    ],
    featured: true,
  },
  {
    id: 3,
    name: 'Presidente Honorario',
    amount: 5000,
    icon: '👑',
    benefits: [
      'Todo lo anterior',
      'Tu nombre en la camiseta oficial',
      'Asado post-partido garantizado',
      'Voz y voto en decisiones del club',
      'Copa personalizada con tu nombre'
    ],
  },
];

// Player Positions
export const POSITIONS = {
  ALL: { code: 'all', name: 'Todos', icon: '⚽' },
  GK: { code: 'GK', name: 'Arqueros', icon: '🧤' },
  DEF: { code: 'DEF', name: 'Defensores', icon: '🛡️' },
  MID: { code: 'MID', name: 'Mediocampistas', icon: '⚡' },
  FWD: { code: 'FWD', name: 'Delanteros', icon: '🎯' },
};

// Player Status
export const PLAYER_STATUS = {
  CAPTAIN: 'capitán',
  COACH: 'dt',
  STARTER: 'titular',
  SUBSTITUTE: 'suplente',
};

// Sponsor Categories
export const SPONSOR_CATEGORIES = {
  PRINCIPAL: 'principal',
  COLABORADOR: 'colaborador',
  AMIGO: 'amigo',
};

// News Categories
export const NEWS_CATEGORIES = {
  TRANSFER: { id: 'transfer', label: 'Fichajes', icon: '🤝' },
  MATCH: { id: 'match', label: 'Partidos', icon: '⚽' },
  FACILITY: { id: 'facility', label: 'Instalaciones', icon: '🎨' },
  YOUTH: { id: 'youth', label: 'Juveniles', icon: '🍻' },
  ANNOUNCEMENT: { id: 'announcement', label: 'Anuncios', icon: '📢' },
};

// Club History Events
export const CLUB_FOUNDING_YEAR = 2025;

// Animation Durations (ms)
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  SCROLL_DELAY: 500,
};

// Breakpoints (should match CSS)
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  DESKTOP: 1024,
  WIDE: 1200,
};
