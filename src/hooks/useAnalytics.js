import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEvent, trackPageView, trackSponsorFunnel, SPONSOR_EVENTS } from '../utils/analytics';

/**
 * Custom hook for analytics tracking
 * Provides easy-to-use analytics functions for components
 */
export const useAnalytics = () => {
  const location = useLocation();

  // Track page views on route change
  useEffect(() => {
    const pageTitle = getPageTitle(location.pathname);
    trackPageView(location.pathname, pageTitle);

    // Track specific page events
    if (location.pathname === '/bancanos') {
      trackEvent(SPONSOR_EVENTS.BANCANOS_PAGE_VIEW);
      trackSponsorFunnel('consideration', { page: '/bancanos' });
    } else if (location.pathname === '/calendario') {
      trackEvent(SPONSOR_EVENTS.CALENDAR_VIEW);
    }
  }, [location]);

  // Helper to get page title
  const getPageTitle = (pathname) => {
    const titles = {
      '/': 'Home - Tercer Tiempo FC',
      '/bancanos': 'Bancanos - Sponsors',
      '/calendario': 'Calendario',
      '/contacto': 'Contacto',
    };
    return titles[pathname] || 'Tercer Tiempo FC';
  };

  // Track sponsor CTA click
  const trackSponsorCTA = useCallback((source) => {
    trackEvent(SPONSOR_EVENTS.CTA_BANCA_CLUB_CLICK, { source });
    trackSponsorFunnel('awareness', { source });
  }, []);

  // Track WhatsApp sponsor click
  const trackWhatsAppSponsor = useCallback((context) => {
    trackEvent(SPONSOR_EVENTS.WHATSAPP_SPONSOR_CLICK, { context });
    trackSponsorFunnel('decision', { action: 'whatsapp_click', context });
  }, []);

  // Track package view
  const trackPackageView = useCallback((packageName) => {
    trackEvent(SPONSOR_EVENTS.PAQUETE_VIEW, { package_name: packageName });
  }, []);

  // Track package contact click
  const trackPackageContact = useCallback((packageName) => {
    trackEvent(SPONSOR_EVENTS.PAQUETE_CONTACTAR_CLICK, { package_name: packageName });
    trackSponsorFunnel('decision', { action: 'package_contact', package: packageName });
  }, []);

  // Track sponsor section scroll
  const trackSponsorScroll = useCallback(() => {
    trackEvent(SPONSOR_EVENTS.SPONSOR_SECTION_SCROLL);
  }, []);

  // Track testimonial view
  const trackTestimonialView = useCallback((testimonialId) => {
    trackEvent(SPONSOR_EVENTS.TESTIMONIAL_VIEW, { testimonial_id: testimonialId });
  }, []);

  // Track FAQ expansion
  const trackFAQExpand = useCallback((question) => {
    trackEvent(SPONSOR_EVENTS.FAQ_SPONSOR_EXPAND, { question });
  }, []);

  // Track team view
  const trackTeamView = useCallback(() => {
    trackEvent(SPONSOR_EVENTS.TEAM_VIEW);
  }, []);

  // Track Why Support view
  const trackWhySupportView = useCallback(() => {
    trackEvent(SPONSOR_EVENTS.WHY_SUPPORT_VIEW);
  }, []);

  // Track Social Proof view
  const trackSocialProofView = useCallback(() => {
    trackEvent(SPONSOR_EVENTS.SOCIAL_PROOF_VIEW);
  }, []);

  return {
    // Event tracking functions
    trackSponsorCTA,
    trackWhatsAppSponsor,
    trackPackageView,
    trackPackageContact,
    trackSponsorScroll,
    trackTestimonialView,
    trackFAQExpand,
    trackTeamView,
    trackWhySupportView,
    trackSocialProofView,

    // Direct access to tracking utilities
    trackEvent,
    SPONSOR_EVENTS,
  };
};

export default useAnalytics;
