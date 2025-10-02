import React from 'react';
import './FloatingWhatsApp.css';
import { createWhatsAppLink } from '../utils/whatsapp';

/**
 * Floating WhatsApp Button
 * CTA flotante para aumentar conversiones a WhatsApp
 */
const FloatingWhatsApp = () => {
  const message = '¡Hola! Quiero saber más sobre Tercer Tiempo FC';
  const whatsappLink = createWhatsAppLink(message);

  return (
    <a
      href={whatsappLink}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <span className="whatsapp-icon" aria-hidden="true">
        💬
      </span>
      <span className="whatsapp-text">¡Escribinos!</span>
      <span className="whatsapp-pulse" aria-hidden="true"></span>
    </a>
  );
};

export default FloatingWhatsApp;
