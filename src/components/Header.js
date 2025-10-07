import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { useApp } from '../context';
import { useNavigation } from '../hooks';
import { NAV_ITEMS } from '../config/constants';
import LazyImage from './LazyImage';

/**
 * Header component with navigation
 * Uses Context API for menu state and custom hooks for navigation
 */
const Header = () => {
  const navigate = useNavigate();
  const { isMenuOpen, toggleMenu, closeMenu, scrolled } = useApp();
  const { navigateTo } = useNavigation();

  const handleClick = (e, item) => {
    e.preventDefault();
    navigateTo(item, { closeMenu });
  };

  const handleDonateClick = () => {
    closeMenu();
    navigate('/donaciones');
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <LazyImage
              src="/escudo-v2.png"
              alt="Tercer Tiempo FC"
              className="logo-escudo"
              priority={true}
            />
            <div className="logo-text">
              <span className="logo-title">Tercer Tiempo FC</span>
              <span className="logo-subtitle">Desde 2025</span>
            </div>
          </Link>

          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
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
            <button className="btn btn-gold" onClick={handleDonateClick}>
              Apoyá
            </button>
            <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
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
