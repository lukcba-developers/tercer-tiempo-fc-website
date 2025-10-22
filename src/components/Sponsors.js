import React, { useCallback } from 'react';
import './Sponsors.css';
import './common/SafeImage.css';
import { useJsonData } from '../hooks';
import { validateSponsorsJSON } from '../utils/jsonValidation';
import { mapSponsorsData, getSponsorsByType as filterSponsorsByType } from '../utils/sponsors';
import SponsorCard from './Sponsors/SponsorCard';

const Sponsors = () => {
  // Cargar datos de sponsors usando hook genérico
  const { data: sponsors = [], loading } = useJsonData(
    '/sponsors.json',
    validateSponsorsJSON,
    mapSponsorsData
  );

  const handleSponsorContact = useCallback((url) => {
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  }, []);

  // Loading skeleton
  if (loading) {
    return (
      <section id="sponsors" className="sponsors section">
        <div className="container">
          <div className="sponsors-header">
            <span className="section-badge">🤝 Los que bancan</span>
            <h2 className="section-title">Cargando sponsors...</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="sponsors" className="sponsors section">
      <div className="container">
        <div className="sponsors-header">
          <span className="section-badge">🤝 Los que bancan</span>
          <h2 className="section-title">Sponsors que son de la Familia</h2>
          <p className="section-subtitle">
            Acá están los comercios y amigos que nos bancan siempre. Sin ellos, esto no sería lo
            mismo, che.
          </p>
        </div>

        {/* Sponsors Principales */}
        <div className="sponsors-category">
          <h3 className="category-title">
            <span className="category-icon">🏆</span>
            Los Grandes de Siempre
          </h3>
          <div className="sponsors-grid principal">
            {filterSponsorsByType(sponsors, 'principal').map((sponsor) => (
              <SponsorCard
                key={sponsor.id}
                sponsor={sponsor}
                type="principal"
                onContact={handleSponsorContact}
              />
            ))}
          </div>
        </div>

        {/* Colaboradores */}
        <div className="sponsors-category">
          <h3 className="category-title">
            <span className="category-icon">🤝</span>
            Los Colaboradores de Corazón
          </h3>
          <div className="sponsors-grid colaboradores">
            {filterSponsorsByType(sponsors, 'colaborador').map((sponsor) => (
              <SponsorCard
                key={sponsor.id}
                sponsor={sponsor}
                type="colaborador"
                onContact={handleSponsorContact}
              />
            ))}
          </div>
        </div>

        {/* Amigos del Equipo */}
        <div className="sponsors-category">
          <h3 className="category-title">
            <span className="category-icon">💚</span>
            Amigos del Equipo
          </h3>
          <div className="sponsors-grid amigos">
            {filterSponsorsByType(sponsors, 'amigo').map((sponsor) => (
              <SponsorCard
                key={sponsor.id}
                sponsor={sponsor}
                type="amigo"
                onContact={handleSponsorContact}
              />
            ))}
          </div>
        </div>

        {/* Agradecimientos */}
        <div className="sponsors-thanks">
          <h3>¡Gracias a todos los que bancan!</h3>
          <p>
            Sin ustedes, los sábados no serían lo mismo. Cada sponsor, cada colaborador, cada amigo
            que nos tira una mano hace que esta banda siga creciendo.
            <strong>¡Dale que va, loco!</strong> 💚⚽
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
