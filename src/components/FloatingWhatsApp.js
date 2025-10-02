import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './FloatingWhatsApp.css';
import {
  createWhatsAppLink,
  createSponsorGeneralMessage,
  createGeneralContactMessage,
} from '../utils/whatsapp';

/**
 * Floating WhatsApp Button - Mejorado con contexto de página
 * CTA flotante para aumentar conversiones a WhatsApp
 * Muestra mensaje diferente según la página actual
 */
const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  // Mostrar después de 3 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Auto-mostrar tooltip la primera vez
      setTimeout(() => setShowTooltip(true), 500);
      setTimeout(() => setShowTooltip(false), 5000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Determinar mensaje según página
  const getMessage = () => {
    if (location.pathname === '/bancanos') {
      return createSponsorGeneralMessage();
    }
    return createGeneralContactMessage();
  };

  const getTooltipText = () => {
    if (location.pathname === '/bancanos') {
      return (
        <>
          💬 ¿Querés ser sponsor?
          <br />
          ¡Hablemos!
        </>
      );
    }
    return '💬 ¡Hablemos por WhatsApp!';
  };

  const whatsappLink = createWhatsAppLink(getMessage());

  if (!isVisible) {
    return null;
  }

  return (
    <div className="floating-whatsapp-wrapper">
      <a
        href={whatsappLink}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <span className="whatsapp-icon" aria-hidden="true">
          💬
        </span>
        <span className="whatsapp-text">¡Escribinos!</span>
        <span className="whatsapp-pulse" aria-hidden="true"></span>
      </a>

      {showTooltip && (
        <div className="whatsapp-tooltip" aria-live="polite">
          {getTooltipText()}
        </div>
      )}
    </div>
  );
};

export default FloatingWhatsApp;
