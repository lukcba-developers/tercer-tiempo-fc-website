import React from 'react';
import './History.css';

const History = () => {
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

  const legends = [
    {
      name: 'El Toti Rodríguez',
      role: 'Fundador y Asador Oficial',
      stats: 'El del asado del miércoles. Sin él no existiríamos.',
      years: 'Desde enero 2025',
      achievements: ['Mejor asado 2025', 'Nunca faltó un sábado', 'Record: 3 goles de chilena'],
    },
    {
      name: "Fede 'La Muralla'",
      role: 'Arquero Legendario',
      stats: '30+ penales atajados (contando los picados)',
      years: '2025-presente',
      achievements: [
        'Valla menos vencida 2023',
        'Atajó 3 penales seguidos borracho',
        'Nunca se lesionó',
      ],
    },
    {
      name: "Juan 'El Profe'",
      role: 'DT y Alma del Equipo',
      stats: '1 copa ganada, 0 expulsiones, 100 puteadas',
      years: '2025-presente',
      achievements: ['Mejor DT 2025', 'Inventó la formación 2-3-5', 'Motivador oficial'],
    },
    {
      name: "Pablo 'El Negro'",
      role: 'Goleador y Cebador',
      stats: '15+ goles, 30+ fernets preparados',
      years: '2025-presente',
      achievements: ['Goleador 2025', 'Mejor fernet de Despeñaderos', 'Hat-trick en una final'],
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
        <h2 className="section-title">De 5 pibes con una pelota a 15+ locos que no paran</h2>

        {/* Hook emocional - Intro storytelling */}
        <div className="history-intro">
          <p className="intro-text">
            Un miércoles cualquiera de enero 2025, el Toti juntó 5 pibes en un asado random. Entre
            el vino y el chorizo, alguien dijo:{' '}
            <strong>"¿Y si armamos un equipo de verdad, che?"</strong>
          </p>
          <p className="intro-highlight">
            Hoy somos más de 15. Ganamos una copa. Y no paramos de crecer.
          </p>
          <p className="intro-tagline">Esta es nuestra historia.</p>
        </div>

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
            {legends.map((legend, index) => (
              <div key={index} className="legend-card">
                <div className="legend-avatar">
                  <div className="avatar-placeholder">⭐</div>
                </div>
                <h4 className="legend-name">{legend.name}</h4>
                <p className="legend-role">{legend.role}</p>
                <p className="legend-stats">{legend.stats}</p>
                <p className="legend-years">{legend.years}</p>
                {legend.achievements && (
                  <div className="legend-achievements">
                    {legend.achievements.map((achievement, idx) => (
                      <span key={idx} className="achievement-badge">
                        {achievement}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cierre con proyección - Lo que viene */}
        <div className="history-future">
          <div className="future-content">
            <h3 className="future-title">¿Lo Próximo?</h3>
            <p className="future-description">
              Un cuadro propio. Más fechas. Más risas. Más fernet.
            </p>
            <p className="future-question">¿Querés ser parte de lo que viene?</p>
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
