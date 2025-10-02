import React, { useState } from 'react';
import './Matches.css';

const Matches = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingMatches = [
    {
      id: 1,
      homeTeam: 'Tercer Tiempo FC',
      awayTeam: 'Los Pibes del Barrio',
      date: '15 Dic',
      time: '20:00',
      competition: 'Liga del Potrero',
      stadium: 'Nuestro Potrero',
      isHome: true,
    },
    {
      id: 2,
      homeTeam: 'Los Changos Unidos',
      awayTeam: 'Tercer Tiempo FC',
      date: '22 Dic',
      time: '18:00',
      competition: 'Copa de la Amistad',
      stadium: 'La Canchita del Club',
      isHome: false,
    },
    {
      id: 3,
      homeTeam: 'Tercer Tiempo FC',
      awayTeam: 'Los del Fondo',
      date: '29 Dic',
      time: '21:00',
      competition: 'Liga del Potrero',
      stadium: 'Nuestro Potrero',
      isHome: true,
    },
  ];

  const recentResults = [
    {
      id: 1,
      homeTeam: 'Tercer Tiempo FC',
      awayTeam: 'Los Naranja',
      homeScore: 3,
      awayScore: 1,
      date: '8 Dic',
      competition: 'Liga Nacional',
    },
    {
      id: 2,
      homeTeam: 'Los del Sur',
      awayTeam: 'Tercer Tiempo FC',
      homeScore: 2,
      awayScore: 2,
      date: '1 Dic',
      competition: 'Liga Nacional',
    },
  ];

  return (
    <section id="matches" className="matches section">
      <div className="container">
        <h2 className="section-title">¡A ver cuándo pinta el próximo quilombo en la cancha!</h2>
        <p className="section-subtitle">No te pierdas un solo momento de acción (¡y de risas!)</p>

        <div className="matches-tabs">
          <button
            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Los que vienen
          </button>
          <button
            className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
          >
            Cómo nos fue
          </button>
        </div>

        {activeTab === 'upcoming' && (
          <div className="matches-list">
            {upcomingMatches.map((match) => (
              <div key={match.id} className="match-card">
                <div className="match-date">
                  <div className="date-day">{match.date.split(' ')[0]}</div>
                  <div className="date-month">{match.date.split(' ')[1]}</div>
                  <div className="match-time">{match.time}</div>
                </div>

                <div className="match-teams">
                  <div className={`team ${match.isHome ? 'team-home' : ''}`}>
                    <span className="team-name">{match.homeTeam}</span>
                    {match.isHome && <span className="home-badge">LOCAL</span>}
                  </div>
                  <div className="vs">VS</div>
                  <div className={`team ${!match.isHome ? 'team-away' : ''}`}>
                    <span className="team-name">{match.awayTeam}</span>
                    {!match.isHome && <span className="away-badge">VISITA</span>}
                  </div>
                </div>

                <div className="match-info">
                  <div className="competition">{match.competition}</div>
                  <div className="stadium">📍 {match.stadium}</div>
                </div>

                <div className="match-actions">
                  <button className="btn btn-primary">Comprar Entradas</button>
                  <button className="btn btn-outline">Ver Detalles</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'results' && (
          <div className="results-list">
            {recentResults.map((result) => (
              <div key={result.id} className="result-card">
                <div className="result-date">
                  <div>{result.date}</div>
                  <div className="competition-badge">{result.competition}</div>
                </div>

                <div className="result-score">
                  <div className="team-result">
                    <span className="team-name">{result.homeTeam}</span>
                    <span className="score">{result.homeScore}</span>
                  </div>
                  <div className="score-separator">-</div>
                  <div className="team-result">
                    <span className="score">{result.awayScore}</span>
                    <span className="team-name">{result.awayTeam}</span>
                  </div>
                </div>

                <div className="result-badge">
                  {result.homeScore > result.awayScore && result.homeTeam === 'Tercer Tiempo FC' ? (
                    <span className="win-badge">Victoria</span>
                  ) : result.homeScore === result.awayScore ? (
                    <span className="draw-badge">Empate</span>
                  ) : (
                    <span className="loss-badge">Derrota</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="matches-cta">
          <div className="cta-content">
            <h3>¿Quieres asistir a todos los partidos?</h3>
            <p>Con la membresía Premium tienes acceso prioritario a todas las entradas</p>
          </div>
          <button className="btn btn-gold">Ver Membresías</button>
        </div>
      </div>
    </section>
  );
};

export default Matches;
