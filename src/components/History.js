import React from 'react';
import './History.css';

const History = () => {
  const milestones = [
    {
      year: "2018",
      title: "El Asado del Miércoles",
      description: "Todo arrancó en un asado random un miércoles. Entre el vino y el chori, alguien tiró: '¿Y si armamos un equipo?'. Y acá estamos, che.",
      icon: "🥩"
    },
    {
      year: "2019",
      title: "El Grupo de WhatsApp",
      description: "Se armó el grupo 'Los Pibes FC' (después lo cambiamos como 10 veces). De 8 pasamos a 20 en dos semanas. La cosa se puso seria.",
      icon: "📱"
    },
    {
      year: "2020",
      title: "La Pandemia no nos Paró",
      description: "Mientras todos estaban encerrados, nosotros nos juntábamos a patear (con barbijo y todo, pero la bocha rodaba igual).",
      icon: "😷"
    },
    {
      year: "2021",
      title: "La Gran 7, Nuestra Casa",
      description: "Conseguimos turno fijo los domingos a las 20hs en La Gran 7. Desde entonces, es sagrado: llueva, truene o haga 40 grados.",
      icon: "🏟️"
    },
    {
      year: "2023",
      title: "50 Locos y Contando",
      description: "Ya somos más de 50. Tuvimos que armar dos equipos porque no entrábamos en la cancha. El asado post-partido es multitudinario.",
      icon: "👥"
    },
    {
      year: "2025",
      title: "3er Puesto en el Relámpago",
      description: "¡Salimos terceros en el Torneo Relámpago de Invierno! Perdimos en semis por penales, pero la fiesta fue como si hubiéramos salido campeones.",
      icon: "🏆"
    }
  ];

  const legends = [
    {
      name: "El Toti Rodríguez",
      role: "Fundador y Asador Oficial",
      stats: "El del asado del miércoles. Sin él no existiríamos.",
      years: "Desde el día 0",
      achievements: ["Mejor asado 2019-2025", "Nunca faltó un domingo", "Record: 3 goles de chilena"]
    },
    {
      name: "Fede 'La Muralla'",
      role: "Arquero Legendario",
      stats: "300+ penales atajados (contando los picados)",
      years: "2018-presente",
      achievements: ["Valla menos vencida 2023", "Atajó 3 penales seguidos borracho", "Nunca se lesionó"]
    },
    {
      name: "Juan 'El Profe'",
      role: "DT y Alma del Equipo",
      stats: "10 copas ganadas, 0 expulsiones, 1000 puteadas",
      years: "2019-presente",
      achievements: ["Mejor DT 2022", "Inventó la formación 2-3-5", "Motivador oficial"]
    },
    {
      name: "Pablo 'El Negro'",
      role: "Goleador y Cebador",
      stats: "150+ goles, 500+ fernets preparados",
      years: "2018-presente",
      achievements: ["Goleador 2021-2024", "Mejor fernet de Córdoba", "Hat-trick en una final"]
    }
  ];

  const values = [
    {
      icon: "🤝",
      title: "La Amistad Primero",
      description: "Acá no importa si ganás o perdés. Lo que vale es la juntada, el abrazo del gol y bancarse entre todos."
    },
    {
      icon: "⚽",
      title: "Pasión por la Redonda",
      description: "Jugamos porque nos gusta, che. No por la plata ni la fama. Por el amor a la pelota nomás."
    },
    {
      icon: "🍖",
      title: "El Sagrado Tercer Tiempo",
      description: "El partido dura 90 minutos, pero el asado es eterno. Sin tercer tiempo, no hay equipo."
    },
    {
      icon: "💪",
      title: "Aguante y Códigos",
      description: "El que puede, banca. El que no, avisa. Pero todos ponen el hombro cuando hace falta."
    }
  ];

  return (
    <section id="history" className="history section">
      <div className="container">
        <h2 className="section-title">La Historia de los Pibes</h2>
        <p className="section-subtitle">
          Desde aquel miércoles del asado hasta hoy: la banda que no para de crecer
        </p>

        <div className="history-hero">
          <img src="/historia.png" alt="Historia del Tercer Tiempo FC" className="history-hero-image" />
          <div className="history-hero-overlay"></div>
          <div className="history-hero-content">
            <span className="badge-tercer-puesto">🏆 3er Puesto Torneo Relámpago 2025</span>
            <span className="history-hero-year">2018 - 2025</span>
            <h3 className="history-hero-title">7 Años de Amistad y Fútbol</h3>
          </div>
        </div>

        <div className="history-intro">
          <div className="intro-content">
            <h3>¿Cómo arrancó todo esto?</h3>
            <p>
              Mirá, te la hacemos corta: Un miércoles cualquiera del 2018, nos juntamos a comer un asado
              en lo del Toti. Entre el vino y las risas, alguien tiró la idea loca: "¿Y si armamos un
              equipito para jugar los domingos?". Al principio éramos 8 gatos locos que ni botines teníamos.
            </p>
            <p>
              Lo que empezó como una excusa para juntarse y patear una pelota, se transformó en algo más
              grande. Hoy somos más de 50 amigos que cada domingo nos encontramos en La Gran 7 para darle
              a la redonda. Ganamos, perdemos, nos puteamos, nos abrazamos, pero sobre todo: la pasamos bien.
            </p>
            <p>
              <strong>El secreto está en el tercer tiempo:</strong> ese momento sagrado donde el fernet corre,
              el asado humea y las anécdotas del partido se vuelven leyenda. Porque acá, che, el fútbol
              es importante, pero la amistad es lo que nos mantiene unidos.
            </p>
            <div className="history-stats">
              <div className="history-stat">
                <span className="stat-number">312</span>
                <span className="stat-label">Domingos jugados</span>
              </div>
              <div className="history-stat">
                <span className="stat-number">52+</span>
                <span className="stat-label">Amigos en la banda</span>
              </div>
              <div className="history-stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Risas y anécdotas</span>
              </div>
              <div className="history-stat">
                <span className="stat-number">15</span>
                <span className="stat-label">Copas ganadas</span>
              </div>
            </div>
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
          <h3 className="legends-title">Las Leyendas del Club</h3>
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
                      <span key={idx} className="achievement-badge">{achievement}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="history-cta">
          <div className="cta-content">
            <h3>¿Querés ser parte de la historia?</h3>
            <p>Dale que va, siempre hay lugar para uno más en la banda</p>
          </div>
          <a href="https://wa.me/5493512345678?text=Hola!%20Quiero%20sumarme%20al%20equipo!"
             className="btn btn-gold btn-lg"
             target="_blank"
             rel="noopener noreferrer">
            ¡Escribinos por WhatsApp!
          </a>
        </div>
      </div>
    </section>
  );
};

export default History;