import React, { useState, useEffect } from 'react';
import './BackToTop.css';

/**
 * Back to Top Button
 * Aparece después de scrollear 500px
 */
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 500);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Volver arriba"
    >
      <span className="arrow">↑</span>
      <span className="text">Arriba</span>
    </button>
  );
};

export default BackToTop;
