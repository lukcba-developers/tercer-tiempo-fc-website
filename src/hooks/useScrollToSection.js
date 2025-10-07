import { useCallback } from 'react';
import logger from '../utils/logger';

/**
 * Hook for smooth scrolling to sections
 * @returns {Function} scrollToSection function
 */
export const useScrollToSection = () => {
  const scrollToSection = useCallback((sectionId) => {
    // Remove # if included
    const id = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
    const element = document.querySelector(id);

    if (!element) {
      logger.warn(`Section ${id} not found`);
      return false;
    }

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest',
    });

    // Update URL hash without triggering scroll
    if (window.history.pushState) {
      window.history.pushState(null, '', id);
    }

    return true;
  }, []);

  return scrollToSection;
};
