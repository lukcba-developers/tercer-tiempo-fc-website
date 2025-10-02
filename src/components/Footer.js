import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    laBanda: [
      { label: 'La Banda', href: '#team' },
      { label: 'Historia', href: '#history' },
      { label: 'Noticias', href: '#news' },
      { label: 'Donaciones', href: '#donations' },
      { label: 'Sponsors', href: '#sponsors' },
    ],
  };

  const sponsors = [
    { icon: '🍻', name: 'Bar El Colo' },
    { icon: '🥩', name: 'Parrilla Don Luis' },
    { icon: '⚽', name: 'Deportes Córdoba' },
    { icon: '🥤', name: 'Kiosco La Esquina' },
    { icon: '🔨', name: 'Ferretería El Martillo' },
  ];

  const socialLinks = [
    { icon: '📘', label: 'Facebook', href: 'https://facebook.com/tercertiempofc' },
    { icon: '📷', label: 'Instagram', href: 'https://instagram.com/tercertiempofc' },
    { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/5493511234567' },
    { icon: '📺', label: 'YouTube', href: 'https://youtube.com/@tercertiempofc' },
  ];

  return (
    <footer id="contact" className="footer" role="contentinfo">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid-4">
            {/* Columna 1: Logo e Info */}
            <div className="footer-column footer-brand">
              <div className="footer-logo">
                <img src="/escudo-v2.png" alt="Tercer Tiempo FC" className="footer-escudo" />
                <div className="logo-text">
                  <span className="logo-title">Tercer Tiempo FC</span>
                  <span className="logo-subtitle">Despeñaderos, Córdoba</span>
                </div>
              </div>
              <p className="footer-description">
                Pasión, amistad y fútbol en Despeñaderos.
                <strong> ¡Dale que va!</strong>
              </p>
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="social-link"
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span aria-hidden="true">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Columna 2: La Banda (Navegación) */}
            <div className="footer-column">
              <h4 className="footer-title">La Banda</h4>
              <nav aria-label="Enlaces del sitio">
                <ul className="footer-links-list">
                  {footerLinks.laBanda.map((link, index) => (
                    <li key={index}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Columna 3: Contacto */}
            <div className="footer-column">
              <h4 className="footer-title">Contacto</h4>
              <div className="contact-info">
                <p className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>Despeñaderos, Córdoba</span>
                </p>
                <p className="contact-item">
                  <span className="contact-icon">⚽</span>
                  <span>Jugamos en La Gran 7 [Complejo Tribunales]</span>
                </p>
                <p className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <span>Sábados 20:00hs</span>
                </p>
                <p className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>+54 351 460 3456</span>
                </p>
              </div>
              <a
                href="https://wa.me/5493512345678?text=Hola!%20Quiero%20info%20sobre%20el%20equipo"
                className="btn-footer-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="whatsapp-icon">📱</span>
                ¡ESCRIBINOS POR WHATSAPP!
              </a>
            </div>

            {/* Columna 4: Nos Bancan (Sponsors) */}
            <div className="footer-column">
              <h4 className="footer-title">Los que nos bancan</h4>
              <div className="footer-sponsors-grid">
                {sponsors.map((sponsor, index) => (
                  <div key={index} className="footer-sponsor-item">
                    <span className="sponsor-icon">{sponsor.icon}</span>
                    <span className="sponsor-name">{sponsor.name}</span>
                  </div>
                ))}
              </div>
              <a href="#sponsors" className="sponsors-link">
                Ver todos los sponsors →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom: Copyright y Legales */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Tercer Tiempo FC · Despeñaderos, Córdoba 💚⚽
            </p>
            <div className="footer-legal-links">
              <a href="#privacy">Privacidad</a>
              <span className="separator">·</span>
              <a href="#terms">Términos</a>
              <span className="separator">·</span>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
