import React from 'react';
import { Link } from 'react-router-dom';
import './Matches.css';

const Matches = () => {
  // Últimos resultados reales de la Copa Galaxy - Zona Serie B
  const recentResults = [
    {
      id: 1,
      rival: 'Pampa FC',
      resultado: '7 - 0',
      fecha: 'Sáb 27/09',
      ganado: true,
    },
    {
      id: 2,
      rival: 'Basile',
      resultado: '4 - 3',
      fecha: 'Sáb 20/09',
      ganado: true,
    },
    {
      id: 3,
      rival: 'La Vecchia Signora',
      resultado: '0 - 3',
      fecha: 'Sáb 13/09',
      ganado: false,
    },
  ];

  return (
    <section id="matches" className="matches section">
      <div className="container">
        <h2 className="section-title">Últimos Partidos - Copa Galaxy</h2>
        <p className="section-subtitle">Así venimos en la Zona Serie B, che</p>

        {/* Resultados recientes */}
        <div className="results-summary">
          <div className="summary-stats">
            <div className="stat-box">
              <span className="stat-number">3</span>
              <span className="stat-label">Victorias</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">2</span>
              <span className="stat-label">Derrotas</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">4º</span>
              <span className="stat-label">Posición</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">26</span>
              <span className="stat-label">Goles a favor</span>
            </div>
          </div>

          <div className="recent-matches">
            {recentResults.map((partido) => (
              <div key={partido.id} className={`match-result ${partido.ganado ? 'win' : 'loss'}`}>
                <div className="match-result-header">
                  <span className="match-date">{partido.fecha}</span>
                  <span className={`match-badge ${partido.ganado ? 'badge-win' : 'badge-loss'}`}>
                    {partido.ganado ? '✅ Victoria' : '❌ Derrota'}
                  </span>
                </div>
                <div className="match-result-teams">
                  <span className="team-name our-team">Tercer Tiempo</span>
                  <span className="match-score">{partido.resultado}</span>
                  <span className="team-name rival-team">{partido.rival}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA para ver calendario completo */}
        <div className="matches-cta">
          <div className="cta-content">
            <h3>¿Querés ver todos los resultados y la tabla?</h3>
            <p>Mirá la tabla de posiciones completa, próximos partidos y estadísticas</p>
          </div>
          <Link to="/calendario" className="btn btn-gold">
            Ver Calendario Completo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Matches;
