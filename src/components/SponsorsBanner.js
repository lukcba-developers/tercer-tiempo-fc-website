import React, { useState, useEffect } from 'react';
import './SponsorsBanner.css';
import LazyImage from './LazyImage';

/**
 * Banner de sponsors flotante/fijo en la página
 * Se actualiza automáticamente desde /public/sponsors-banner.json
 *
 * Para agregar un nuevo sponsor:
 * 1. Subir el logo a /public/logos-sponsors/
 * 2. Agregar entrada en sponsors-banner.json con la ruta del logo
 * 3. ¡Listo! Se actualiza automáticamente
 */
const SponsorsBanner = () => {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/sponsors-banner.json')
      .then((response) => response.json())
      .then((data) => {
        // Filtrar solo sponsors activos
        const activeSponsors = data.sponsors.filter((s) => s.activo !== false);
        setSponsors(activeSponsors);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error cargando sponsors banner:', error);
        setLoading(false);
      });
  }, []);

  if (loading || sponsors.length === 0) {
    return null;
  }

  return (
    <section className="sponsors-banner">
      <div className="sponsors-banner-container">
        <div className="sponsors-banner-label">
          <span className="label-icon">🤝</span>
          <span className="label-text">Sponsors Oficiales</span>
        </div>

        <div className="sponsors-banner-scroll">
          <div className="sponsors-banner-track">
            {/* Duplicamos el array para hacer loop infinito */}
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <a
                key={`${sponsor.id}-${index}`}
                href={sponsor.link}
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-banner-item"
                title={sponsor.nombre}
              >
                <LazyImage
                  src={sponsor.logo}
                  alt={sponsor.nombre}
                  className="sponsor-banner-logo"
                  priority={false}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsBanner;
