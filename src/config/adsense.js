/**
 * Google AdSense Configuration
 *
 * Configuración centralizada para todos los anuncios de AdSense del sitio.
 * Facilita la gestión y actualización de slots publicitarios.
 */

// ⚠️ IMPORTANTE: Reemplazar con tus datos reales de AdSense
export const ADSENSE_CONFIG = {
  // Tu Publisher ID (ca-pub-XXXXXXXXXXXXXXXX)
  publisherId: 'ca-pub-7749305087095261', // ✅ ID real configurado

  // Modo de prueba (true = muestra placeholders, false = carga AdSense real)
  testMode: false, // ✅ Modo producción activado - Anuncios reales activos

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
      slot: '1765596163', // ✅ Slot ID real configurado
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior homepage (728x90)',
    },
    sidebarTop: {
      slot: '2345678901', // No usado actualmente
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar superior (300x250)',
    },
    betweenSections: {
      slot: '8856143344', // ✅ Slot ID real configurado
      size: 'auto',
      format: 'auto',
      description: 'Entre secciones responsive',
    },
    bottomBanner: {
      slot: '8139432827', // ✅ Slot ID real configurado
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner inferior homepage (728x90)',
    },
  },

  // Página Calendario
  calendario: {
    topBanner: {
      slot: '1490263990', // ✅ Slot ID real configurado
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior calendario (728x90)',
    },
    sidebar: {
      slot: '6578939148', // ✅ Slot ID real configurado
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar calendario (300x250)',
    },
    betweenResults: {
      slot: '4200187817', // ✅ Slot ID real configurado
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

const adsenseConfig = {
  ADSENSE_CONFIG,
  AD_SLOTS,
  AD_BEHAVIOR,
  AD_BLACKLIST,
  isAdAllowed,
  getAdSlot,
  loadAdSenseScript,
};

export default adsenseConfig;
