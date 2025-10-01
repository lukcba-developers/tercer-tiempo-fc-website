import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    club: [
      { label: 'Cómo arrancó todo', href: '#history' },
      { label: 'Lo que nos mueve', href: '#values' },
      { label: 'El potrero', href: '#facilities' },
      { label: 'La banda', href: '#team' }
    ],
    socios: [
      { label: '¡Vení a jugar!', href: '#join' },
      { label: 'Los beneficios', href: '#benefits' },
      { label: 'El grupo de WhatsApp', href: '#members' },
      { label: 'Bancá al equipo', href: '#support' }
    ],
    info: [
      { label: 'Vení a alentar', href: '#attend' },
      { label: 'La remera', href: '#merchandise' },
      { label: 'Las novedades', href: '#news' }
    ],
    contacto: [
      { label: 'Escribinos', href: '#contact' },
      { label: 'Para la prensa', href: '#press' },
      { label: 'Sumate al grupo', href: '#join-us' },
      { label: 'Dudas', href: '#faq' }
    ]
  };

  const socialLinks = [
    { icon: '📘', label: 'Facebook', href: 'https://facebook.com/tercertiempofc' },
    { icon: '📷', label: 'Instagram', href: 'https://instagram.com/tercertiempofc' },
    { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/5493511234567' },
    { icon: '📺', label: 'YouTube', href: 'https://youtube.com/@tercertiempofc' }
  ];

  return (
    <footer id="contact" className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/escudo-v2.png" alt="Tercer Tiempo FC" className="footer-escudo" />
                <div className="logo-text">
                  <span className="logo-title">Tercer Tiempo FC</span>
                  <span className="logo-subtitle">Desde 2025</span>
                </div>
              </div>
              <p className="footer-description">
                Somos la banda que se junta cada semana para darle a la redonda y después al asado. ¡Acá la amistad es lo que vale!
              </p>
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="social-link"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">El Club</h4>
              <ul>
                {footerLinks.club.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">Para los Pibes</h4>
              <ul>
                {footerLinks.socios.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">Info que te sirve</h4>
              <ul>
                {footerLinks.info.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-contact">
              <h4 className="footer-title">¿Dónde nos encontrás?</h4>
              <div className="contact-info">
                <p>⚽ <strong>Equipo de:</strong> Despeñaderos, Córdoba</p>
                <p>📍 <strong>Jugamos en:</strong> La Gran 7 [Complejo Tribunales]</p>
                <p>Córdoba Capital - Sábados 20:00hs</p>
                <a
                  href="https://www.google.com/maps/place/La+Gran+7+%5BComplejo+Tribunales%5D/@-31.4340075,-64.1809108,15z/data=!4m6!3m5!1s0x9432a2ed17f69df1:0x4b6c077a65895199!8m2!3d-31.4340075!4d-64.1809108!16s%2Fg%2F11b8_qw629"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--dorado)', textDecoration: 'none', fontSize: '0.9rem' }}
                >
                  🗺️ Ver en Google Maps
                </a>
                <p>📞 +54 351 460 3456</p>
                <p>📱 WhatsApp: +54 9 351 234 5678</p>
              </div>
              <a
                href="https://wa.me/5493512345678?text=Hola!%20Quiero%20info%20sobre%20el%20equipo"
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>📱</span>
                ¡ESCRIBINOS POR WHATSAPP!
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-legal">
              <p>© {currentYear} Tercer Tiempo FC - La banda de amigos que no para de crecer 💚</p>
              <div className="legal-links">
                <a href="#privacy">Privacidad</a>
                <span>|</span>
                <a href="#terms">Términos</a>
                <span>|</span>
                <a href="#cookies">Cookies</a>
              </div>
            </div>
            <div className="footer-sponsors">
              <span>Nos bancan:</span>
              <div className="sponsor-logos">
                <span className="sponsor">🍻 Bar El Colo</span>
                <span className="sponsor">🥩 Parrilla Don Luis</span>
                <span className="sponsor">⚽ Deportes Córdoba</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;