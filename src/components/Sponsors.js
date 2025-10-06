import React, { useState, useEffect } from 'react';
import './Sponsors.css';
import SafeImage from './common/SafeImage';
import './common/SafeImage.css';
import { loadAndValidateJSON, validateSponsorsJSON } from '../utils/jsonValidation';

const Sponsors = () => {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar sponsors desde JSON con validación
    const cargarSponsors = async () => {
      const result = await loadAndValidateJSON('/sponsors.json', validateSponsorsJSON);

      if (result.success && result.data) {
        // Mapear datos del JSON al formato esperado por el componente
        const sponsorsMapeados = result.data.map((s) => ({
          id: s.id,
          name: s.nombre,
          category: s.categoria,
          description: s.descripcion,
          logo: s.logo,
          type: s.tipo,
          contact: s.contacto?.whatsapp || s.contacto?.instagram || '#',
          contactType: s.contacto?.whatsapp
            ? 'whatsapp'
            : s.contacto?.instagram
              ? 'instagram'
              : null,
          benefits: s.beneficios,
        }));

        setSponsors(sponsorsMapeados);
      } else {
        console.error('❌ Error validando sponsors:', result.errors);
      }

      setLoading(false);
    };

    cargarSponsors();
  }, []);

  const getSponsorsByType = (type) => {
    return sponsors.filter((sponsor) => sponsor.type === type);
  };

  const handleSponsorContact = (sponsor) => {
    if (sponsor.contact !== '#') {
      window.open(sponsor.contact, '_blank');
    }
  };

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
            {getSponsorsByType('principal').map((sponsor) => (
              <div key={sponsor.id} className="sponsor-card principal-card">
                <div className="sponsor-badge principal-badge">Principal</div>
                <div className="sponsor-logo">
                  {sponsor.logo.startsWith('/') || sponsor.logo.startsWith('http') ? (
                    <SafeImage
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="sponsor-logo-img"
                      fallbackIcon={sponsor.name.charAt(0)}
                    />
                  ) : (
                    sponsor.logo
                  )}
                </div>
                <h4 className="sponsor-name">{sponsor.name}</h4>
                <span className="sponsor-category">{sponsor.category}</span>
                <p className="sponsor-description">{sponsor.description}</p>
                <div className="sponsor-benefits">
                  <span className="benefits-label">🎁 Beneficio:</span>
                  <p>{sponsor.benefits}</p>
                </div>
                {sponsor.contact !== '#' && (
                  <button
                    className="sponsor-contact-btn"
                    onClick={() => handleSponsorContact(sponsor)}
                  >
                    {sponsor.contactType === 'instagram' ? '📸 Instagram' : '📱 WhatsApp'}
                  </button>
                )}
              </div>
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
            {getSponsorsByType('colaborador').map((sponsor) => (
              <div key={sponsor.id} className="sponsor-card colaborador-card">
                <div className="sponsor-badge colaborador-badge">Colaborador</div>
                <div className="sponsor-logo">
                  {sponsor.logo.startsWith('/') || sponsor.logo.startsWith('http') ? (
                    <SafeImage
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="sponsor-logo-img"
                      fallbackIcon={sponsor.name.charAt(0)}
                    />
                  ) : (
                    sponsor.logo
                  )}
                </div>
                <h4 className="sponsor-name">{sponsor.name}</h4>
                <span className="sponsor-category">{sponsor.category}</span>
                <p className="sponsor-description">{sponsor.description}</p>
                <div className="sponsor-benefits">
                  <span className="benefits-label">🎁</span>
                  <p>{sponsor.benefits}</p>
                </div>
              </div>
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
            {getSponsorsByType('amigo').map((sponsor) => (
              <div key={sponsor.id} className="sponsor-card amigo-card">
                <div className="sponsor-logo">
                  {sponsor.logo.startsWith('/') || sponsor.logo.startsWith('http') ? (
                    <SafeImage
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="sponsor-logo-img"
                      fallbackIcon={sponsor.name.charAt(0)}
                    />
                  ) : (
                    sponsor.logo
                  )}
                </div>
                <h4 className="sponsor-name">{sponsor.name}</h4>
                <p className="sponsor-description">{sponsor.description}</p>
                <div className="sponsor-benefits">
                  <p>{sponsor.benefits}</p>
                </div>
              </div>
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
