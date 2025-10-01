import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ isMenuOpen, setIsMenuOpen, scrolled }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const menuItems = [
    { label: 'Inicio', href: '/', isRoute: true },
    { label: 'Calendario', href: '/calendario', isRoute: true },
    { label: 'Los Picados', href: '/picados', isRoute: true },
    { label: 'Dale una Mano', href: '#donations', special: true },
    { label: 'Novedades', href: '#news' },
    { label: 'Hablemos', href: '/contacto', isRoute: true }
  ];

  const handleClick = (e, item) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (item.isRoute) {
      navigate(item.href);
    } else {
      if (!isHomePage) {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(item.href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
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
              <span className="logo-subtitle">Desde el picado</span>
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