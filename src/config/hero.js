/**
 * Configuración del Hero/Carrusel
 *
 * Centraliza configuración y elimina números mágicos de Hero.js
 */

export const HERO_CONFIG = {
  // Timing del carrusel
  CAROUSEL_INTERVAL_MS: 5000, // 5 segundos
  TRANSITION_DURATION_MS: 300, // 0.3 segundos

  // Configuración de slides
  AUTO_PLAY: true,
  INFINITE_LOOP: true,
};

/**
 * Estadísticas del Hero
 * Números clave que se muestran en todos los slides
 */
export const HERO_STATS = [
  {
    id: 'founded',
    number: '2025',
    label: 'Desde que la bocha nos unió',
  },
  {
    id: 'members',
    number: '15+',
    label: 'La banda que no para de crecer',
  },
  {
    id: 'laughs',
    number: '∞',
    label: 'Risas compartidas',
  },
];

/**
 * Definición de slides del carrusel
 *
 * NOTA: Los handlers (ctaAction, secondaryAction) se definen en el componente
 * porque dependen de hooks (navigate, trackAnalytics, etc.)
 *
 * Esta configuración define solo el contenido estático.
 */
export const HERO_SLIDES_CONTENT = [
  {
    id: 'slide-1',
    title: 'La banda que no para de crecer',
    subtitle: '15+ locos, ∞ risas, puro fútbol amateur',
    cta: '🤝 Bancá al Equipo',
    ctaType: 'sponsor', // para identificar qué handler usar
    secondaryCta: 'Conocé más',
    secondaryCtaType: 'scroll-team',
    image: 'fans',
  },
  {
    id: 'slide-2',
    title: {
      line1: '¡Acá se patea la bocha',
      line2: 'y se cultiva la amistad!',
    },
    subtitle: 'Desde aquel picado, ¡formamos una familia que no se achica con nada!',
    cta: '🤝 Bancá al Equipo',
    ctaType: 'sponsor',
    secondaryCta: '¿Cuándo jugamos?',
    secondaryCtaType: 'navigate-calendario',
    image: 'stadium',
  },
  {
    id: 'slide-3',
    title: 'El verdadero Tercer Tiempo',
    subtitle: 'Donde el asado y la amistad son tan importantes como el gol',
    cta: '🤝 Bancá al Equipo',
    ctaType: 'sponsor',
    secondaryCta: 'Ver Partidos',
    secondaryCtaType: 'navigate-calendario',
    image: 'celebration',
  },
];

/**
 * Helper: Obtener título formateado
 * Algunos títulos tienen múltiples líneas (objeto), otros son string simple
 */
export const getFormattedTitle = (title) => {
  if (typeof title === 'string') {
    return title;
  }

  // Si es objeto con line1 y line2
  if (title.line1 && title.line2) {
    return (
      <>
        <span className="title-line">{title.line1}</span>
        <span className="title-line">{title.line2}</span>
      </>
    );
  }

  return title;
};

/**
 * Helper: Construir slides con handlers
 * Combina el contenido estático con los handlers del componente
 *
 * @param {object} handlers - Objeto con los handlers según tipo
 * @returns {array} Slides completos con handlers
 */
export const buildSlidesWithHandlers = (handlers) => {
  return HERO_SLIDES_CONTENT.map((slide) => ({
    ...slide,
    title: getFormattedTitle(slide.title),
    ctaAction: handlers[slide.ctaType] || (() => {}),
    secondaryAction: handlers[slide.secondaryCtaType] || (() => {}),
  }));
};

export default HERO_CONFIG;
