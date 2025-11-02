/**
 * Instagram Transformers - Funciones puras para transformar datos de Instagram
 *
 * Extrae lógica de transformación de News.js para mejorar testabilidad y reusabilidad.
 * Todas las funciones son puras (sin side effects) y fáciles de testear.
 */

import { NEWS_CONFIG } from '../../config/news';

/**
 * Extrae título del caption de Instagram
 * Toma la primera línea y la trunca si es muy larga
 *
 * @param {string} caption - Caption completo del post
 * @param {number} maxLength - Longitud máxima del título
 * @returns {string} Título extraído y truncado
 */
export const extractTitle = (caption, maxLength = NEWS_CONFIG.TITLE_MAX_LENGTH) => {
  if (!caption || typeof caption !== 'string') {
    return NEWS_CONFIG.IMAGE_PLACEHOLDERS.instagram + ' Nueva publicación';
  }

  const firstLine =
    caption.split('\n')[0] || NEWS_CONFIG.IMAGE_PLACEHOLDERS.instagram + ' Nueva publicación';

  if (firstLine.length > maxLength) {
    return firstLine.substring(0, maxLength) + '...';
  }

  return firstLine;
};

/**
 * Extrae excerpt del caption
 * Trunca el texto completo si es muy largo
 *
 * @param {string} caption - Caption completo del post
 * @param {number} maxLength - Longitud máxima del excerpt
 * @returns {string} Excerpt truncado
 */
export const extractExcerpt = (caption, maxLength = NEWS_CONFIG.EXCERPT_MAX_LENGTH) => {
  if (!caption || typeof caption !== 'string') {
    return '';
  }

  if (caption.length > maxLength) {
    return caption.substring(0, maxLength) + '...';
  }

  return caption;
};

/**
 * Calcula diferencia en horas entre dos fechas
 *
 * @param {string|Date} timestamp - Fecha del post
 * @param {Date} now - Fecha actual (inyectada para facilitar testing)
 * @returns {number} Diferencia en horas
 */
export const getHoursDifference = (timestamp, now = new Date()) => {
  const postDate = new Date(timestamp);
  const diffMs = now - postDate;
  return Math.floor(diffMs / (1000 * 60 * 60));
};

/**
 * Formatea fecha de Instagram en formato relativo
 * "Recién", "Hace 3h", "Hace 2 días", "15 Oct"
 *
 * @param {string|Date} timestamp - Timestamp del post
 * @param {Date} now - Fecha actual (inyectada para testing)
 * @returns {string} Fecha formateada
 */
export const formatInstagramDate = (timestamp, now = new Date()) => {
  const diffHours = getHoursDifference(timestamp, now);
  const diffDays = Math.floor(diffHours / 24);

  // Menos de 1 hora
  if (diffHours < NEWS_CONFIG.DATE_FORMAT.RECENT_HOURS) {
    return 'Recién';
  }

  // Menos de 24 horas
  if (diffHours < NEWS_CONFIG.DATE_FORMAT.TODAY_HOURS) {
    return `Hace ${diffHours}h`;
  }

  // Ayer
  if (diffDays === 1) {
    return 'Ayer';
  }

  // Menos de 7 días
  if (diffDays < NEWS_CONFIG.DATE_FORMAT.WEEK_DAYS) {
    return `Hace ${diffDays} días`;
  }

  // Más de 7 días: mostrar fecha absoluta
  const postDate = new Date(timestamp);
  return postDate.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
  });
};

/**
 * Transforma un post de Instagram al formato de noticia
 * Función principal que combina todas las transformaciones
 *
 * @param {Object} post - Post de Instagram (del API)
 * @returns {Object} Noticia formateada
 */
export const transformPostToNews = (post) => {
  if (!post || !post.id) {
    throw new Error('Post inválido: se requiere al menos un ID');
  }

  return {
    id: post.id,
    title: extractTitle(post.caption),
    excerpt: extractExcerpt(post.caption),
    date: formatInstagramDate(post.timestamp),
    category: NEWS_CONFIG.CATEGORIES.INSTAGRAM,
    image: post.media_url || '',
    thumbnail: post.thumbnail_url || post.media_url, // Para videos, usar thumbnail
    link: post.permalink || '',
    type: 'instagram',
    mediaType: post.media_type || 'IMAGE', // IMAGE, VIDEO, CAROUSEL_ALBUM
    featured: false,
  };
};

/**
 * Transforma un array de posts de Instagram a noticias
 *
 * @param {Array} posts - Array de posts de Instagram
 * @returns {Array} Array de noticias formateadas
 */
export const transformPostsToNews = (posts) => {
  if (!Array.isArray(posts)) {
    console.warn('transformPostsToNews: se esperaba un array, recibido:', typeof posts);
    return [];
  }

  return posts
    .filter((post) => post && post.id) // Filtrar posts inválidos
    .map(transformPostToNews);
};

/**
 * Combina noticias de Instagram con noticias estáticas
 * Prioriza Instagram, muestra estáticas solo si no hay Instagram
 *
 * @param {Array} instagramNews - Noticias de Instagram
 * @param {Array} staticNews - Noticias estáticas
 * @param {number} limit - Límite total de noticias a mostrar
 * @returns {Array} Noticias combinadas
 */
export const combineNews = (
  instagramNews = [],
  staticNews = [],
  limit = NEWS_CONFIG.TOTAL_NEWS_TO_SHOW
) => {
  // Si hay posts de Instagram, priorizar esos
  if (instagramNews.length > 0) {
    return instagramNews.slice(0, limit);
  }

  // Si no hay Instagram, mostrar noticias estáticas
  return staticNews.slice(0, limit);
};

const transformers = {
  extractTitle,
  extractExcerpt,
  getHoursDifference,
  formatInstagramDate,
  transformPostToNews,
  transformPostsToNews,
  combineNews,
};

export default transformers;
