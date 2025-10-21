/**
 * Google AdSense Configuration
 *
 * Configuración centralizada para todos los anuncios de AdSense del sitio.
 * Facilita la gestión y actualización de slots publicitarios.
 */

// ⚠️ IMPORTANTE: Reemplazar con tus datos reales de AdSense
export const ADSENSE_CONFIG = {
  // Tu Publisher ID (ca-pub-XXXXXXXXXXXXXXXX)
  publisherId: 'ca-pub-XXXXXXXXXXXXXXXX', // ← Cambiar por tu ID real

  // Modo de prueba (true = muestra placeholders, false = carga AdSense real)
  testMode: true, // ← Cambiar a false cuando tengas el Publisher ID

  // Script de AdSense (se carga automáticamente)
  scriptSrc: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
};

/**
 * Slots de Anuncios por Ubicación
 *
 * Cada slot representa un espacio publicitario específico.
 * Los IDs se obtienen de tu cuenta de Google AdSense.
 */
export const AD_SLOTS = {
  // Homepage
  homepage: {
    topBanner: {
      slot: '1234567890', // ← Reemplazar con tu slot ID
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior homepage (728x90)',
    },
    sidebarTop: {
      slot: '2345678901', // ← Reemplazar con tu slot ID
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar superior (300x250)',
    },
    betweenSections: {
      slot: '3456789012', // ← Reemplazar con tu slot ID
      size: 'auto',
      format: 'auto',
      description: 'Entre secciones responsive',
    },
    bottomBanner: {
      slot: '4567890123', // ← Reemplazar con tu slot ID
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner inferior homepage (728x90)',
    },
  },

  // Página Calendario
  calendario: {
    topBanner: {
      slot: '5678901234', // ← Reemplazar con tu slot ID
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior calendario (728x90)',
    },
    sidebar: {
      slot: '6789012345', // ← Reemplazar con tu slot ID
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar calendario (300x250)',
    },
    betweenResults: {
      slot: '7890123456', // ← Reemplazar con tu slot ID
      size: 'auto',
      format: 'auto',
      description: 'Entre resultados',
    },
  },

  // Página Contacto
  contacto: {
    sidebar: {
      slot: '8901234567', // ← Reemplazar con tu slot ID
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar contacto (300x250)',
    },
  },

  // Mobile específicos
  mobile: {
    banner: {
      slot: '9012345678', // ← Reemplazar con tu slot ID
      size: 'mobile',
      format: 'horizontal',
      description: 'Banner mobile (320x100)',
    },
  },
};

/**
 * Configuración de comportamiento de anuncios
 */
export const AD_BEHAVIOR = {
  // Lazy loading (cargar solo cuando están cerca del viewport)
  lazyLoad: true,
  lazyLoadMargin: '200px', // Distancia antes de cargar

  // Responsive
  responsive: true,

  // Límite de anuncios por página (recomendado: máximo 3)
  maxAdsPerPage: 3,

  // Analytics tracking
  trackImpression: true,
  trackClicks: true,
};

/**
 * Páginas donde NO mostrar anuncios
 * (ej: página de conversión de sponsors)
 */
export const AD_BLACKLIST = [
  '/bancanos', // No mostrar anuncios en página de sponsors (conversión)
  '/donaciones', // No mostrar en página de donaciones
];

/**
 * Helper: Verificar si una página permite anuncios
 * @param {string} pathname - Ruta actual (window.location.pathname)
 * @returns {boolean}
 */
export const isAdAllowed = (pathname) => {
  return !AD_BLACKLIST.some((blacklisted) => pathname.includes(blacklisted));
};

/**
 * Helper: Obtener configuración de slot
 * @param {string} location - Ubicación (ej: "homepage.topBanner")
 * @returns {object|null}
 */
export const getAdSlot = (location) => {
  const parts = location.split('.');
  let config = AD_SLOTS;

  for (const part of parts) {
    config = config[part];
    if (!config) {
      return null;
    }
  }

  return config;
};

/**
 * Helper: Cargar script de AdSense
 * @returns {Promise}
 */
export const loadAdSenseScript = () => {
  return new Promise((resolve, reject) => {
    // Si ya está cargado, resolver inmediatamente
    if (window.adsbygoogle) {
      resolve();
      return;
    }

    // Si estamos en modo test, no cargar el script
    if (ADSENSE_CONFIG.testMode) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = `${ADSENSE_CONFIG.scriptSrc}?client=${ADSENSE_CONFIG.publisherId}`;
    script.async = true;
    script.crossOrigin = 'anonymous';

    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load AdSense script'));

    document.head.appendChild(script);
  });
};

export default {
  ADSENSE_CONFIG,
  AD_SLOTS,
  AD_BEHAVIOR,
  AD_BLACKLIST,
  isAdAllowed,
  getAdSlot,
  loadAdSenseScript,
};
