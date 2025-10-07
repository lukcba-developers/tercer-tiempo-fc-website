/**
 * Analytics utility for tracking sponsor conversion events
 * Ready for Google Analytics 4 integration
 */

import logger from './logger';

// Event categories and names
export const SPONSOR_EVENTS = {
  // Alta prioridad - Conversión directa
  CTA_BANCA_CLUB_CLICK: {
    event: 'cta_banca_club_click',
    description: 'Click en CTA principal sponsors',
    category: 'sponsor_conversion',
    priority: 'high',
  },
  WHATSAPP_SPONSOR_CLICK: {
    event: 'whatsapp_sponsor_click',
    description: 'Click WhatsApp desde Bancanos',
    category: 'sponsor_conversion',
    priority: 'high',
  },
  PAQUETE_VIEW: {
    event: 'paquete_view',
    description: 'Visualización de paquetes',
    category: 'sponsor_engagement',
    priority: 'high',
  },
  PAQUETE_CONTACTAR_CLICK: {
    event: 'paquete_contactar_click',
    description: 'Click en botón de paquete específico',
    category: 'sponsor_conversion',
    priority: 'high',
  },

  // Media prioridad - Engagement
  SPONSOR_SECTION_SCROLL: {
    event: 'sponsor_section_scroll',
    description: 'Scroll hasta sección sponsors',
    category: 'sponsor_engagement',
    priority: 'medium',
  },
  TESTIMONIAL_VIEW: {
    event: 'testimonial_view',
    description: 'Visualización de testimonios',
    category: 'sponsor_engagement',
    priority: 'medium',
  },
  FAQ_SPONSOR_EXPAND: {
    event: 'faq_sponsor_expand',
    description: 'Expansión de FAQ de sponsors',
    category: 'sponsor_engagement',
    priority: 'medium',
  },
  WHY_SUPPORT_VIEW: {
    event: 'why_support_view',
    description: 'Visualización sección Por Qué Bancarnos',
    category: 'sponsor_engagement',
    priority: 'medium',
  },
  SOCIAL_PROOF_VIEW: {
    event: 'social_proof_view',
    description: 'Visualización de prueba social sponsors',
    category: 'sponsor_engagement',
    priority: 'medium',
  },

  // Baja prioridad - Navegación
  TEAM_VIEW: {
    event: 'team_view',
    description: 'Visualización de equipo',
    category: 'navigation',
    priority: 'low',
  },
  CALENDAR_VIEW: {
    event: 'calendar_view',
    description: 'Visualización de calendario',
    category: 'navigation',
    priority: 'low',
  },
  BANCANOS_PAGE_VIEW: {
    event: 'bancanos_page_view',
    description: 'Visita a página Bancanos',
    category: 'sponsor_funnel',
    priority: 'high',
  },

  // Eventos de Donaciones
  DONACIONES_PAGE_VIEW: {
    event: 'donaciones_page_view',
    description: 'Visita a página Donaciones',
    category: 'donation_funnel',
    priority: 'high',
  },
  DONATION_AMOUNT_CLICK: {
    event: 'donation_amount_click',
    description: 'Click en monto de donación',
    category: 'donation_conversion',
    priority: 'high',
  },

  // Eventos de Instagram
  INSTAGRAM_POST_CLICK: {
    event: 'instagram_post_click',
    description: 'Click en post de Instagram',
    category: 'social_engagement',
    priority: 'medium',
  },
  INSTAGRAM_LINK_CLICK: {
    event: 'instagram_link_click',
    description: 'Click en "Ver en Instagram"',
    category: 'social_engagement',
    priority: 'medium',
  },
  INSTAGRAM_SECTION_VIEW: {
    event: 'instagram_section_view',
    description: 'Visualización de sección News con Instagram',
    category: 'engagement',
    priority: 'low',
  },
  DONATION_ALIAS_COPY: {
    event: 'donation_alias_copy',
    description: 'Copia de alias CBU',
    category: 'donation_conversion',
    priority: 'high',
  },
  DONATION_WHATSAPP_CLICK: {
    event: 'donation_whatsapp_click',
    description: 'Click WhatsApp desde Donaciones',
    category: 'donation_conversion',
    priority: 'high',
  },
};

/**
 * Track an analytics event
 * @param {Object} eventConfig - Event configuration from SPONSOR_EVENTS
 * @param {Object} additionalData - Additional data to track with the event
 */
export const trackEvent = (eventConfig, additionalData = {}) => {
  if (!eventConfig || !eventConfig.event) {
    logger.warn('[Analytics] Invalid event config:', eventConfig);
    return;
  }

  const eventData = {
    event_name: eventConfig.event,
    event_category: eventConfig.category,
    event_priority: eventConfig.priority,
    event_description: eventConfig.description,
    timestamp: new Date().toISOString(),
    ...additionalData,
  };

  // Log en development
  logger.log('[Analytics Event]', eventData);

  // Google Analytics 4 (gtag)
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventConfig.event, {
      event_category: eventConfig.category,
      event_label: eventConfig.description,
      ...additionalData,
    });
  }

  // Facebook Pixel (opcional)
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventConfig.event, additionalData);
  }

  // Cualquier otro servicio de analytics puede agregarse acá
};

/**
 * Track page view
 * @param {string} pagePath - Path of the page
 * @param {string} pageTitle - Title of the page
 */
export const trackPageView = (pagePath, pageTitle) => {
  logger.log('[Analytics PageView]', { pagePath, pageTitle });

  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-NT6WWSXQDR', {
      page_path: pagePath,
      page_title: pageTitle,
    });
  }
};

/**
 * Track sponsor funnel progression
 * @param {string} stage - Stage of the funnel (awareness, consideration, decision, conversion)
 * @param {Object} data - Additional data about the funnel stage
 */
export const trackSponsorFunnel = (stage, data = {}) => {
  const funnelEvent = {
    event: `sponsor_funnel_${stage}`,
    description: `Sponsor funnel: ${stage}`,
    category: 'sponsor_funnel',
    priority: 'high',
  };

  trackEvent(funnelEvent, {
    funnel_stage: stage,
    ...data,
  });
};

/**
 * Track time spent on sponsor-related sections
 * @param {string} section - Section name
 * @param {number} timeSpent - Time in seconds
 */
export const trackTimeSpent = (section, timeSpent) => {
  trackEvent(
    {
      event: 'section_time_spent',
      description: `Time spent on ${section}`,
      category: 'engagement',
      priority: 'medium',
    },
    {
      section,
      time_spent_seconds: timeSpent,
    }
  );
};

/**
 * Track scroll depth
 * @param {number} percentage - Scroll percentage (0-100)
 * @param {string} page - Page identifier
 */
export const trackScrollDepth = (percentage, page) => {
  // Only track at certain milestones
  const milestones = [25, 50, 75, 100];
  if (milestones.includes(percentage)) {
    trackEvent(
      {
        event: 'scroll_depth',
        description: `Scrolled ${percentage}% of ${page}`,
        category: 'engagement',
        priority: 'low',
      },
      {
        scroll_percentage: percentage,
        page,
      }
    );
  }
};

const analytics = {
  SPONSOR_EVENTS,
  trackEvent,
  trackPageView,
  trackSponsorFunnel,
  trackTimeSpent,
  trackScrollDepth,
};

export default analytics;
