import { NEWS_CATEGORIES } from '../../config/constants';

/**
 * News articles data
 */
export const news = [
  {
    id: 1,
    title: "¡Volvió el 'Cachengue'! Dejó el laburo y se suma al mediocampo",
    excerpt:
      'Después de 2 años en Río Cuarto, el Negro vuelve a la banda. Ya estamos armando el asado de bienvenida.',
    date: '2025-01-15T10:00:00',
    dateDisplay: 'Hace 2 horas',
    category: NEWS_CATEGORIES.TRANSFER.id,
    image: NEWS_CATEGORIES.TRANSFER.id,
    featured: true,
  },
  {
    id: 2,
    title: "¡Ganamos 5-3 y se armó el asado épico! El 'Negro' metió un triplete",
    excerpt:
      'Le dimos una paliza a Los del Cerro y después nos cebamos todos los fernets. El Pollo se durmió en la cancha.',
    date: '2025-01-14T18:30:00',
    dateDisplay: 'Ayer',
    category: NEWS_CATEGORIES.MATCH.id,
    image: NEWS_CATEGORIES.MATCH.id,
    featured: false,
  },
  {
    id: 3,
    title: '¡Pintamos la canchita! Se juntó la banda y quedó como nueva',
    excerpt:
      'Entre todos le dimos una manito de pintura a los arcos y arreglamos las redes. El Turco trajo el asado para todos.',
    date: '2025-01-12T14:00:00',
    dateDisplay: 'Hace 3 días',
    category: NEWS_CATEGORIES.FACILITY.id,
    image: NEWS_CATEGORIES.FACILITY.id,
    featured: false,
  },
  {
    id: 4,
    title: 'Los pibes del barrio ya somos 50 locos',
    excerpt:
      'Empezamos siendo 11 y mirá ahora negro. Ya no entramos en La Gran 7, vamos a tener que conseguir cancha más grande.',
    date: '2025-01-10T16:00:00',
    dateDisplay: 'Hace 5 días',
    category: NEWS_CATEGORIES.YOUTH.id,
    image: NEWS_CATEGORIES.YOUTH.id,
    featured: false,
  },
];

/**
 * Image placeholder mapping
 */
export const NEWS_IMAGE_PLACEHOLDERS = {
  [NEWS_CATEGORIES.TRANSFER.id]: NEWS_CATEGORIES.TRANSFER.icon,
  [NEWS_CATEGORIES.MATCH.id]: NEWS_CATEGORIES.MATCH.icon,
  [NEWS_CATEGORIES.FACILITY.id]: NEWS_CATEGORIES.FACILITY.icon,
  [NEWS_CATEGORIES.YOUTH.id]: NEWS_CATEGORIES.YOUTH.icon,
  default: '📰',
};

/**
 * Category display names
 */
export const NEWS_CATEGORY_LABELS = {
  [NEWS_CATEGORIES.TRANSFER.id]: 'Se suma la banda',
  [NEWS_CATEGORIES.MATCH.id]: 'Los Picados',
  [NEWS_CATEGORIES.FACILITY.id]: 'La Banda',
  [NEWS_CATEGORIES.YOUTH.id]: 'Los Pibes',
  [NEWS_CATEGORIES.ANNOUNCEMENT.id]: 'Anuncios',
};
