import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ isMenuOpen, setIsMenuOpen, scrolled }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const menuItems = [
    { label: 'Inicio', href: '/', isRoute: true },
    { label: 'La Banda', href: '#team' },
    { label: 'Calendario', href: '/calendario', isRoute: true },
    { label: 'Dale una Mano', href: '#donations', special: true },
    { label: 'Los que Bancan', href: '#sponsors' },
    { label: 'Novedades', href: '#news' },
    { label: 'Hablemos', href: '/contacto', isRoute: true }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  const handleClick = (e, item) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (item.isRoute) {
      navigate(item.href);
    } else {
      // Para enlaces de sección (#team, #sponsors, etc.)
      if (!isHomePage) {
        // Si no estamos en la página principal, navegar primero y luego scroll
        navigate('/');
        // Usar un timeout más largo y verificar que el DOM esté listo
        const checkAndScroll = () => {
          const element = document.querySelector(item.href);
          if (element) {
            scrollToSection(item.href);
          } else {
            // Si no encontró el elemento, intentar nuevamente
            setTimeout(checkAndScroll, 100);
          }
        };
        setTimeout(checkAndScroll, 500);
      } else {
        // Si ya estamos en la página principal, scroll directo
        scrollToSection(item.href);
      }
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="nav-logo">
            <img src="/escudo-v2.png" alt="Tercer Tiempo FC" className="logo-escudo" />
            <div className="logo-text">
              <span className="logo-title">Tercer Tiempo FC</span>
              <span className="logo-subtitle">Desde 2025</span>
            </div>
          </Link>

          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`nav-link ${item.special ? 'nav-link-special' : ''}`}
                onClick={(e) => handleClick(e, item)}
              >
                {item.label}
                {item.special && <span className="badge-new">Premium</span>}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="btn btn-gold"
              onClick={() => navigate('/contacto')}
            >
              ¡Sumate!
            </button>
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;