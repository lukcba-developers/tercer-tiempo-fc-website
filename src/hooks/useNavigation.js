import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useScrollToSection } from './useScrollToSection';
import { ANIMATION } from '../config/constants';

/**
 * Custom hook for navigation handling
 * Handles both route-based and section-based navigation
 * @returns {Object} Navigation utilities
 */
export const useNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const scrollToSection = useScrollToSection();

  const isHomePage = location.pathname === '/';

  /**
   * Navigate to a route or section
   * @param {Object} item - Navigation item
   * @param {Object} options - Navigation options
   */
  const navigateTo = useCallback(
    (item, options = {}) => {
      const { closeMenu, onComplete } = options;

      // Close mobile menu if provided
      if (closeMenu && typeof closeMenu === 'function') {
        closeMenu();
      }

      // Route navigation
      if (item.isRoute) {
        navigate(item.href);
        // Scroll to top when navigating to routes
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (onComplete) {
          onComplete();
        }
        return;
      }

      // Section navigation
      if (!isHomePage) {
        // If not on home page, navigate home first
        navigate('/');
        setTimeout(() => {
          scrollToSection(item.href);
          if (onComplete) {
            onComplete();
          }
        }, ANIMATION.SCROLL_DELAY);
      } else {
        // Already on home page, just scroll
        scrollToSection(item.href);
        if (onComplete) {
          onComplete();
        }
      }
    },
    [navigate, isHomePage, scrollToSection]
  );

  /**
   * Navigate to home page
   */
  const navigateHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  /**
   * Navigate back
   */
  const navigateBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return {
    navigateTo,
    navigateHome,
    navigateBack,
    isHomePage,
    currentPath: location.pathname,
  };
};
