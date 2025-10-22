/**
 * Configuración de Noticias e Instagram
 *
 * Centraliza números mágicos y configuración de News.js
 */

export const NEWS_CONFIG = {
  // Límites de texto
  TITLE_MAX_LENGTH: 60,
  EXCERPT_MAX_LENGTH: 150,

  // Cantidad de posts
  INSTAGRAM_POSTS_LIMIT: 3,
  STATIC_NEWS_COUNT: 2,
  TOTAL_NEWS_TO_SHOW: 5,

  // Formato de fecha relativa
  DATE_FORMAT: {
    RECENT_HOURS: 1, // "Recién" si es menos de 1 hora
    TODAY_HOURS: 24, // "Hace Xh" si es menos de 24 horas
    WEEK_DAYS: 7, // "Hace X días" si es menos de 7 días
  },

  // Placeholders de imágenes por categoría
  IMAGE_PLACEHOLDERS: {
    transfer: '🤝',
    match: '⚽',
    facility: '🎨',
    youth: '🍻',
    instagram: '📸',
    default: '📰',
  },

  // Categorías de noticias
  CATEGORIES: {
    INSTAGRAM: '📸 Instagram',
    MATCH: '⚽ Partidos',
    TEAM: '👥 Equipo',
    GENERAL: '📰 General',
  },
};

/**
 * Noticias estáticas (hardcoded)
 * TODO: Migrar a JSON cuando se implemente backend
 */
export const STATIC_NEWS = [
  {
    id: 'news-1',
    title: 'Tercer Tiempo FC: El inicio de una historia copada',
    excerpt:
      'Todo empezó con un grupo de amigos que querían juntarse a jugar. Hoy somos más de 50 locos...',
    date: '15 Ene 2025',
    category: NEWS_CONFIG.CATEGORIES.GENERAL,
    image: NEWS_CONFIG.IMAGE_PLACEHOLDERS.default,
    featured: true,
    type: 'static',
  },
  {
    id: 'news-2',
    title: 'Copa de Invierno 2025: Arrancamos con todo',
    excerpt:
      'Ya estamos compitiendo en la Copa de Invierno. 10 equipos, pura pasión y ganas de ganar...',
    date: '10 Oct 2025',
    category: NEWS_CONFIG.CATEGORIES.MATCH,
    image: NEWS_CONFIG.IMAGE_PLACEHOLDERS.match,
    featured: false,
    type: 'static',
  },
];

export default NEWS_CONFIG;
