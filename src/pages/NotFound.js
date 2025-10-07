import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';
import SEO from '../components/SEO';
import LazyImage from '../components/LazyImage';

/**
 * Página 404 Personalizada - Tercer Tiempo FC
 * Página de error con temática del equipo
 */
const NotFound = () => {
  useEffect(() => {
    // Track 404 page views for analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_not_found', {
        page_path: window.location.pathname,
      });
    }
  }, []);

  return (
    <div className="not-found-page">
      <SEO
        title="Página no encontrada - Tercer Tiempo FC"
        description="La página que buscás no existe. Volvé al inicio del sitio de Tercer Tiempo FC."
        url={`https://tercertiempofc.com${window.location.pathname}`}
      />

      <div className="not-found-container">
        {/* Escudo del equipo */}
        <div className="not-found-logo">
          <LazyImage src="/escudo-v2.png" alt="Tercer Tiempo FC" priority={true} />
        </div>

        {/* Número 404 estilizado */}
        <div className="not-found-number">
          <span className="four">4</span>
          <span className="zero">⚽</span>
          <span className="four">4</span>
        </div>

        {/* Mensaje principal */}
        <h1 className="not-found-title">¡Uy! Esta jugada salió fuera de lugar</h1>
        <p className="not-found-subtitle">
          La página que estás buscando no existe o fue movida de posición.
          <br />
          Parece que esta jugada quedó en offside. 🤷‍♂️
        </p>

        {/* Navegación útil */}
        <div className="not-found-navigation">
          <h2>¿A dónde querés ir?</h2>
          <div className="not-found-links">
            <Link to="/" className="not-found-link">
              <span className="link-icon">🏠</span>
              <span className="link-text">Inicio</span>
            </Link>
            <Link to="/calendario" className="not-found-link">
              <span className="link-icon">📅</span>
              <span className="link-text">Calendario</span>
            </Link>
            <Link to="/bancanos" className="not-found-link">
              <span className="link-icon">💚</span>
              <span className="link-text">Bancanos</span>
            </Link>
            <Link to="/donaciones" className="not-found-link">
              <span className="link-icon">⚽</span>
              <span className="link-text">Donaciones</span>
            </Link>
            <Link to="/contacto" className="not-found-link">
              <span className="link-icon">📞</span>
              <span className="link-text">Contacto</span>
            </Link>
          </div>
        </div>

        {/* CTA Principal */}
        <div className="not-found-cta">
          <Link to="/" className="btn btn-primary btn-lg">
            Volver al Inicio
          </Link>
        </div>

        {/* Mensaje motivacional */}
        <div className="not-found-footer">
          <p>"En el fútbol, como en la vida, lo importante es levantarse después de cada caída."</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
