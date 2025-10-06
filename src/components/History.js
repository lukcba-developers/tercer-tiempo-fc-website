import React, { useState, useEffect } from 'react';
import './History.css';

const History = () => {
  const [legendarios, setLegendarios] = useState([]);

  useEffect(() => {
    fetch('/legendarios.json')
      .then((response) => response.json())
      .then((data) => setLegendarios(data.legendarios))
      .catch((error) => console.error('Error loading legendarios:', error));
  }, []);

  const milestones = [
    {
      year: 'Enero 2025',
      title: 'El Asado Que Cambió Todo',
      description:
        "El Toti armó un asado random con 5 pibes. Entre el vino y el chori, nació la idea: '¿Y si armamos un equipo de verdad, che?'. Nadie imaginaba que 8 meses después seríamos más de 50.",
      icon: '🔥',
    },
    {
      year: 'Febrero 2025',
      title: 'Nace "Los Pibes FC"',
      description:
        'Se armó el grupo de WhatsApp. De 8 pasamos a 20 en dos semanas. La cosa se puso seria: había que conseguir cancha, remeras y un nombre definitivo (lo cambiamos 10 veces).',
      icon: '💪',
    },
    {
      year: 'Marzo 2025',
      title: 'La Primera Cancha',
      description:
        'Conseguimos turno los sábados en una cancha de Despeñaderos. Desde entonces, es sagrado: llueva, truene o haga 40 grados. El fútbol de los sábados es innegociable.',
      icon: '⚽',
    },
    {
      year: 'Junio 2025',
      title: '¡Somos Más de 15!',
      description:
        'La banda crece sin parar. El asado post-partido se vuelve tradición. Empiezan a llegar los primeros sponsors locales. Ya no somos solo un grupo, somos un equipo de verdad.',
      icon: '🎯',
    },
    {
      year: 'Agosto 2025',
      title: '3er Puesto en el Torneo',
      description:
        '¡Salimos terceros en el Torneo Relámpago de Invierno! Perdimos en semis por penales, pero la fiesta duró 3 días. El fernet se acabó a las 6 AM. Inolvidable.',
      icon: '🏆',
    },
  ];

  const values = [
    {
      icon: '🤝',
      title: 'La Amistad Primero',
      description:
        'Acá no importa si ganás o perdés. Lo que vale es la juntada, el abrazo del gol y bancarse entre todos.',
    },
    {
      icon: '⚽',
      title: 'Pasión por la Redonda',
      description:
        'Jugamos porque nos gusta, che. No por la plata ni la fama. Por el amor a la pelota nomás.',
    },
    {
      icon: '🍖',
      title: 'El Sagrado Tercer Tiempo',
      description:
        'El partido dura 90 minutos, pero el asado es eterno. Sin tercer tiempo, no hay equipo.',
    },
    {
      icon: '💪',
      title: 'Aguante y Códigos',
      description:
        'El que puede, banca. El que no, avisa. Pero todos ponen el hombro cuando hace falta.',
    },
  ];

  return (
    <section id="history" className="history section">
      <div className="container">
        <h2 className="section-title">Nuestra Historia</h2>

        <div className="history-hero">
          <img
            src="/historia.png"
            alt="Historia del Tercer Tiempo FC"
            className="history-hero-image"
          />
          <div className="history-hero-overlay"></div>
          <div className="history-hero-content">
            <span className="badge-tercer-puesto">🏆 3er Puesto Torneo Relámpago 2025</span>
            <span className="history-hero-year">2025 - Presente</span>
            <h3 className="history-hero-title">Primer Año de Amistad y Fútbol</h3>
          </div>
        </div>

        <div className="timeline">
          <h3 className="timeline-title">Los Momentos que nos Marcaron</h3>
          <div className="timeline-container">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-icon">{milestone.icon}</div>
                <div className="timeline-content">
                  <h4 className="timeline-year">{milestone.year}</h4>
                  <h5 className="timeline-event">{milestone.title}</h5>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="values-section">
          <h3 className="values-title">Lo que nos Une</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="legends">
          <h3 className="legends-title">Las Leyendas del Equipo</h3>
          <div className="legends-grid">
            {legendarios.map((legend) => (
              <div key={legend.id} className="legend-card">
                <div className="legend-avatar">
                  <img
                    src={legend.foto}
                    alt={legend.nombreCompleto}
                    className="legend-photo"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="avatar-placeholder" style={{ display: 'none' }}>
                    ⭐
                  </div>
                </div>
                <h4 className="legend-name">{legend.nombreCompleto}</h4>
                <p className="legend-role">{legend.apodo}</p>
                <p className="legend-stats">
                  {legend.posicion} {legend.numero ? `#${legend.numero}` : ''}
                </p>
                <p className="legend-years">{legend.temporadas.join(' - ')}</p>
                {legend.logros && (
                  <div className="legend-achievements">
                    {legend.logros.map((logro, idx) => (
                      <span key={idx} className="achievement-badge">
                        {logro}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="history-cta">
          <a
            href="https://wa.me/5493513088400?text=Hola!%20Quiero%20sumarme%20al%20equipo!"
            className="btn btn-gold btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Unite a la Banda
          </a>
        </div>
      </div>
    </section>
  );
};

export default History;
