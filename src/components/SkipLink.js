import React from 'react';
import './SkipLink.css';

/**
 * Skip Link Component for Accessibility
 * Allows keyboard users to skip directly to main content
 */
const SkipLink = () => {
  return (
    <a href="#main-content" className="skip-link">
      Saltar al contenido principal
    </a>
  );
};

export default SkipLink;
