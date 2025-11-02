import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Footer.css';
import LazyImage from './LazyImage';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  const footerLinks = {
    laBanda: [
      { label: 'La Banda', href: '/#team', section: 'team' },
      { label: 'Historia', href: '/#history', section: 'history' },
      { label: 'Noticias', href: '/#news', section: 'news' },
      { label: 'Donaciones', href: '/donaciones', isRoute: true },
      { label: 'Sponsors', href: '/#sponsors', section: 'sponsors' },
    ],
  };

  const handleNavClick = (e, link) => {
    e.preventDefault();

    if (link.isRoute) {
      // Navegar a ruta directamente
      navigate(link.href);
    } else if (link.section) {
      // Si estamos en home, hacer scroll
      if (location.pathname === '/') {
        const element = document.getElementById(link.section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Si estamos en otra página, navegar a home y hacer scroll
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(link.section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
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
    { icon: '📷', label: 'Instagram', href: 'https://www.instagram.com/teamtercertiempo/' },
    { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/5493511234567' },
    { icon: '📺', label: 'YouTube', href: 'https://youtube.com/@tercertiempofc' },
  ];

  return (
    <footer id="contact" className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          {/* Logo y descripción */}
          <div className="footer-brand">
            <div className="footer-logo">
              <LazyImage
                src="/escudo-v2.png"
                alt="Tercer Tiempo FC"
                className="footer-escudo"
                priority={false}
              />
              <div className="logo-text">
                <span className="logo-title">TERCER TIEMPO FC</span>
                <span className="logo-subtitle">Despeñaderos, Córdoba</span>
              </div>
            </div>
            <p className="footer-tagline">
              Pasión, amistad y fútbol en Despeñaderos. ¡Dale que va!
            </p>
          </div>

          {/* Navegación rápida */}
          <nav className="footer-nav" aria-label="Enlaces del sitio">
            <h4>La Banda</h4>
            <ul>
              {footerLinks.laBanda.map((link, index) => (
                <li key={index}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="footer-contact">
            <h4>Contacto</h4>
            <p className="contact-item">
              <span className="icon">📍</span>
              Despeñaderos, Córdoba
            </p>
            <p className="contact-item">
              <span className="icon">⚽</span>
              Sábados 20:00hs
            </p>
            <p className="contact-item">
              <span className="icon">📞</span>
              +54 9 351 3088400
            </p>
          </div>

          {/* Sponsors */}
          <div className="footer-sponsors">
            <h4>Los que nos bancan</h4>
            <div className="sponsors-list">
              {sponsors.slice(0, 4).map((sponsor, index) => (
                <span key={index} className="sponsor-emoji" title={sponsor.name}>
                  {sponsor.icon}
                </span>
              ))}
            </div>
            <a
              href="/#sponsors"
              className="sponsors-link"
              onClick={(e) => handleNavClick(e, { section: 'sponsors', href: '/#sponsors' })}
            >
              Ver todos los sponsors →
            </a>
          </div>
        </div>

        {/* Redes sociales + Copyright */}
        <div className="footer-bottom">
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
                {social.icon}
              </a>
            ))}
          </div>
          <div className="footer-center">
            <p className="footer-copyright">
              © {currentYear} Tercer Tiempo FC · Despeñaderos, Córdoba 💚⚽
            </p>
            <div className="footer-dev">
              <span>Desarrollado por</span>
              <a
                href="https://pibelabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pibelabs-link"
                aria-label="Desarrollado por pibelabs"
              >
                <LazyImage
                  src="/pibelabs-logo-dark.svg"
                  alt="pibelabs"
                  className="pibelabs-logo"
                  priority={false}
                />
              </a>
            </div>
          </div>
          <div className="footer-legal">
            <a href="#privacy">Privacidad</a>
            <span>·</span>
            <a href="#terms">Términos</a>
            <span>·</span>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
