/**
 * Analytics configuration
 * Google Analytics 4 and other analytics services setup
 */

import logger from '../utils/logger';

// Google Analytics 4 Measurement ID
export const GA4_MEASUREMENT_ID = 'G-NT6WWSXQDR';

// Facebook Pixel ID (opcional)
export const FB_PIXEL_ID = null;

// Analytics configuration options
export const ANALYTICS_CONFIG = {
  // Enable/disable analytics in development
  enableInDevelopment: false,

  // Enable/disable specific platforms
  enableGA4: true,
  enableFacebookPixel: false,

  // Cookie consent (required for GDPR compliance)
  cookieConsent: true,

  // Debug mode
  debug: process.env.NODE_ENV === 'development',
};

/**
 * Initialize Google Analytics 4
 * Add this script to public/index.html:
 *
 * <!-- Google Analytics 4 -->
 * <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
 * <script>
 *   window.dataLayer = window.dataLayer || [];
 *   function gtag(){dataLayer.push(arguments);}
 *   gtag('js', new Date());
 *   gtag('config', 'G-XXXXXXXXXX');
 * </script>
 */

export const initializeAnalytics = () => {
  if (typeof window === 'undefined') {
    return;
  }

  // Skip if disabled in development
  if (process.env.NODE_ENV === 'development' && !ANALYTICS_CONFIG.enableInDevelopment) {
    logger.log('[Analytics] Disabled in development mode');
    return;
  }

  // Initialize Google Analytics 4
  if (ANALYTICS_CONFIG.enableGA4 && window.gtag) {
    window.gtag('config', GA4_MEASUREMENT_ID, {
      send_page_view: false, // We'll track page views manually
      cookie_flags: ANALYTICS_CONFIG.cookieConsent ? 'SameSite=None;Secure' : '',
    });
    logger.log('[Analytics] Google Analytics 4 initialized');
  }

  // Initialize Facebook Pixel
  if (ANALYTICS_CONFIG.enableFacebookPixel && FB_PIXEL_ID && window.fbq) {
    window.fbq('init', FB_PIXEL_ID);
    logger.log('[Analytics] Facebook Pixel initialized');
  }
};

const analyticsConfig = {
  GA4_MEASUREMENT_ID,
  FB_PIXEL_ID,
  ANALYTICS_CONFIG,
  initializeAnalytics,
};

export default analyticsConfig;
