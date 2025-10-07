/**
 * Instagram API Configuration
 * Configuración centralizada para la integración de Instagram
 */

export const INSTAGRAM_CONFIG = {
  // Base URL de la API
  API_BASE_URL: 'https://graph.instagram.com',

  // Endpoints disponibles
  ENDPOINTS: {
    USER_MEDIA: '/me/media',
    MEDIA_DETAILS: '/{media-id}',
    REFRESH_TOKEN: '/refresh_access_token',
  },

  // Campos que queremos obtener de cada post
  MEDIA_FIELDS: [
    'id',
    'caption',
    'media_type',
    'media_url',
    'permalink',
    'timestamp',
    'thumbnail_url',
    'username',
  ].join(','),

  // Configuración de cache
  CACHE: {
    ENABLED: true,
    DURATION: 30 * 60 * 1000, // 30 minutos en milisegundos
    KEY: 'instagram_posts_cache',
  },

  // Configuración de refresh
  REFRESH: {
    INTERVAL: 30 * 60 * 1000, // 30 minutos
    ENABLED: true,
  },

  // Límites de la API
  RATE_LIMITS: {
    REQUESTS_PER_HOUR: 200,
    MAX_RETRIES: 3,
    BACKOFF_MS: 1000,
  },

  // Configuración de desarrollo
  DEV: {
    ENABLE_LOGS: process.env.NODE_ENV === 'development',
    MOCK_DATA: false, // Cambiar a true para usar datos de prueba
  },
};

/**
 * Obtiene la configuración de Instagram desde variables de entorno
 * @returns {Object} Configuración de Instagram
 */
export const getInstagramCredentials = () => {
  const accessToken = process.env.REACT_APP_INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.REACT_APP_INSTAGRAM_USER_ID;

  if (!accessToken) {
    console.warn(
      '⚠️ Instagram Access Token no configurado. Por favor, configurar REACT_APP_INSTAGRAM_ACCESS_TOKEN en .env.local'
    );
  }

  return {
    accessToken,
    userId,
    isConfigured: Boolean(accessToken),
  };
};

/**
 * Valida que la configuración de Instagram esté completa
 * @returns {boolean}
 */
export const isInstagramConfigured = () => {
  const { isConfigured } = getInstagramCredentials();
  return isConfigured;
};

/**
 * Obtiene la URL completa de un endpoint
 * @param {string} endpoint - Nombre del endpoint
 * @param {Object} params - Parámetros adicionales
 * @returns {string} URL completa
 */
export const getEndpointUrl = (endpoint, params = {}) => {
  const { accessToken } = getInstagramCredentials();
  const baseUrl = `${INSTAGRAM_CONFIG.API_BASE_URL}${endpoint}`;

  const urlParams = new URLSearchParams({
    access_token: accessToken,
    ...params,
  });

  return `${baseUrl}?${urlParams.toString()}`;
};

export default INSTAGRAM_CONFIG;
