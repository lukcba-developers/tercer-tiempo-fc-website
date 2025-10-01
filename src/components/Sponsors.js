import React from 'react';
import './Sponsors.css';

const Sponsors = () => {
  const sponsors = [
    {
      id: 1,
      name: 'Bar El Colo',
      category: 'Gastronomía',
      description: 'Donde arrancó todo con el primer fernet de la banda',
      logo: '🍻',
      type: 'principal',
      contact: 'https://wa.me/5493511234567?text=Hola!%20Vengo%20por%20Tercer%20Tiempo%20FC',
      benefits: 'Descuento 15% mostrando la remera del equipo'
    },
    {
      id: 2,
      name: 'Parrilla Don Luis',
      category: 'Gastronomía',
      description: 'El asado post-partido que nunca falta',
      logo: '🥩',
      type: 'principal',
      contact: 'https://wa.me/5493511234568?text=Hola!%20Soy%20de%20Tercer%20Tiempo%20FC',
      benefits: 'Choripán gratis cada 10 asados'
    },
    {
      id: 3,
      name: 'Deportes Córdoba',
      category: 'Deportes',
      description: 'Nos banca con el equipamiento desde el 2019',
      logo: '⚽',
      type: 'principal',
      contact: 'https://wa.me/5493511234569?text=Consulta%20por%20Tercer%20Tiempo%20FC',
      benefits: 'Precio especial en botines y pelotas'
    },
    {
      id: 4,
      name: 'Kiosco La Esquina',
      category: 'Comercio',
      description: 'Siempre con las gaseosas frías para después del partido',
      logo: '🥤',
      type: 'colaborador',
      contact: '#',
      benefits: 'Crédito para la banda en fechas especiales'
    },
    {
      id: 5,
      name: 'Ferretería El Martillo',
      category: 'Servicios',
      description: 'Nos ayuda con el mantenimiento de la cancha',
      logo: '🔨',
      type: 'colaborador',
      contact: '#',
      benefits: 'Herramientas y materiales a precio de costo'
    },
    {
      id: 6,
      name: 'Farmacia San Martín',
      category: 'Salud',
      description: 'Botiquín siempre completo gracias a ellos',
      logo: '⚕️',
      type: 'colaborador',
      contact: '#',
      benefits: 'Descuentos en productos deportivos'
    },
    {
      id: 7,
      name: 'Taller Mecánico "El Checo"',
      category: 'Servicios',
      description: 'Mantiene andando las motos de la banda',
      logo: '🔧',
      type: 'amigo',
      contact: '#',
      benefits: 'Service gratuito para miembros del equipo'
    },
    {
      id: 8,
      name: 'Peluquería "El Tigre"',
      category: 'Servicios',
      description: 'Nos deja presentables para las fotos del equipo',
      logo: '✂️',
      type: 'amigo',
      contact: '#',
      benefits: 'Corte gratis el día del partido'
    }
  ];

  const getSponsorsByType = (type) => {
    return sponsors.filter(sponsor => sponsor.type === type);
  };

  const handleSponsorContact = (sponsor) => {
    if (sponsor.contact !== '#') {
      window.open(sponsor.contact, '_blank');
    }
  };

  return (
    <section id="sponsors" className="sponsors section">
      <div className="container">
        <div className="sponsors-header">
          <span className="section-badge">🤝 Los que bancan</span>
          <h2 className="section-title">Sponsors que son de la Familia</h2>
          <p className="section-subtitle">
            Acá están los comercios y amigos que nos bancan siempre. Sin ellos, esto no sería lo mismo, che.
          </p>
        </div>

        {/* Sponsors Principales */}
        <div className="sponsors-category">
          <h3 className="category-title">
            <span className="category-icon">🏆</span>
            Los Grandes de Siempre
          </h3>
          <div className="sponsors-grid principal">
            {getSponsorsByType('principal').map(sponsor => (
              <div key={sponsor.id} className="sponsor-card principal-card">
                <div className="sponsor-badge principal-badge">Principal</div>
                <div className="sponsor-logo">{sponsor.logo}</div>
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
            {getSponsorsByType('colaborador').map(sponsor => (
              <div key={sponsor.id} className="sponsor-card colaborador-card">
                <div className="sponsor-badge colaborador-badge">Colaborador</div>
                <div className="sponsor-logo">{sponsor.logo}</div>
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
            {getSponsorsByType('amigo').map(sponsor => (
              <div key={sponsor.id} className="sponsor-card amigo-card">
                <div className="sponsor-logo">{sponsor.logo}</div>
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
            <h3>¿Querés ser parte de la familia?</h3>
            <p>
              Si tenés un comercio o negocio y querés bancarnos, hablemos.
              Juntos podemos hacer crecer tanto al equipo como a tu emprendimiento.
            </p>
            <div className="sponsor-benefits-list">
              <div className="benefit-item">
                <span className="benefit-icon">📢</span>
                <span>Publicidad en nuestras redes sociales</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">👕</span>
                <span>Logo en nuestras camisetas de entrenamiento</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎯</span>
                <span>Acceso directo a 50+ clientes potenciales</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🤝</span>
                <span>Networking con otros comerciantes del barrio</span>
              </div>
            </div>
            <a
              href="https://wa.me/5493512345678?text=Hola!%20Quiero%20info%20para%20ser%20sponsor%20de%20Tercer%20Tiempo%20FC"
              className="btn btn-gold btn-lg become-sponsor-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>📱</span>
              ¡Hablemos por WhatsApp!
            </a>
          </div>
        </div>

        {/* Agradecimientos */}
        <div className="sponsors-thanks">
          <h3>¡Gracias a todos los que bancan!</h3>
          <p>
            Sin ustedes, los domingos no serían lo mismo. Cada sponsor, cada colaborador,
            cada amigo que nos tira una mano hace que esta banda siga creciendo.
            <strong>¡Dale que va, loco!</strong> 💚⚽
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;