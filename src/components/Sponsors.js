import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Sponsors.css';
import SafeImage from './common/SafeImage';
import './common/SafeImage.css';
import { loadAndValidateJSON, validateSponsorsJSON } from '../utils/jsonValidation';

const Sponsors = () => {
  const navigate = useNavigate();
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
          contact: s.contacto?.whatsapp || '#',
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
                    📱 Contactar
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

        {/* Amigos del Club */}
        <div className="sponsors-category">
          <h3 className="category-title">
            <span className="category-icon">💚</span>
            Amigos del Club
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

        {/* Call to Action para nuevos sponsors */}
        <div className="become-sponsor">
          <div className="become-sponsor-content">
            <h3>Sumá tu Negocio a la Banda</h3>
            <p className="sponsor-intro">
              <strong>Acá no vendemos humo, che.</strong> Somos 15+ jugadores que se juntan cada
              sábado. Bancarnos te da <strong>visibilidad real</strong> y conexión directa con la
              gente de Despeñaderos. Win-win para tu negocio y para la banda.
            </p>

            <h4 className="benefits-title">💼 ¿Qué ganás siendo sponsor?</h4>
            <div className="sponsor-benefits-list">
              <div className="benefit-item">
                <span className="benefit-icon">📱</span>
                <div className="benefit-text">
                  <strong>Exposición en Redes Sociales</strong>
                  <p>Posts semanales e historias en vivo que llegan a cientos de personas</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">👕</span>
                <div className="benefit-text">
                  <strong>Logo en Camisetas y Materiales</strong>
                  <p>Tu marca caminando por todo Despeñaderos</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎯</span>
                <div className="benefit-text">
                  <strong>Acceso Directo a tu Público</strong>
                  <p>Jóvenes 18-45 años con poder de compra local</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🤝</span>
                <div className="benefit-text">
                  <strong>Networking Real</strong>
                  <p>Conectá con otros negocios y emprendedores de la zona</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📍</span>
                <div className="benefit-text">
                  <strong>Presencia en Nuestro Sitio Web</strong>
                  <p>Página propia con logo, contacto y beneficios exclusivos</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">💚</span>
                <div className="benefit-text">
                  <strong>Conexión con la Comunidad</strong>
                  <p>Tu marca asociada a amistad, deporte y familia. Eso no tiene precio</p>
                </div>
              </div>
            </div>

            <div className="sponsor-packages">
              <h4 className="packages-title">📦 Paquetes de Sponsoreo</h4>
              <div className="packages-grid">
                <div className="package-card">
                  <div className="package-badge">🏆 PRINCIPAL</div>
                  <div className="package-name">El Grande de Siempre</div>
                  <ul className="package-features">
                    <li>Logo grande en camisetas</li>
                    <li>4 posts mensuales dedicados</li>
                    <li>Destacado en sitio web</li>
                    <li>Mención en todos los eventos</li>
                    <li>Acceso a base de datos</li>
                  </ul>
                </div>
                <div className="package-card">
                  <div className="package-badge colaborador">🤝 COLABORADOR</div>
                  <div className="package-name">El del Corazón</div>
                  <ul className="package-features">
                    <li>Logo en materiales</li>
                    <li>2 posts mensuales</li>
                    <li>Presencia en web</li>
                    <li>Menciones en redes</li>
                  </ul>
                </div>
                <div className="package-card">
                  <div className="package-badge amigo">💚 AMIGO</div>
                  <div className="package-name">El de la Banda</div>
                  <ul className="package-features">
                    <li>Mención en redes</li>
                    <li>Logo en sitio web</li>
                    <li>Agradecimientos públicos</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="sponsor-cta-final">
              <p className="cta-text">
                <strong>Dale que va.</strong> Hablemos sin compromiso y armamos un plan a medida.
                Win-win para todos.
              </p>
              <button
                className="btn btn-gold btn-lg become-sponsor-btn"
                onClick={() => navigate('/bancanos')}
                type="button"
              >
                <span>🤝</span>
                Ver Paquetes y Precios
              </button>
              <p className="cta-subtext">Respuesta en menos de 24 horas · Sin letra chica</p>
            </div>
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
