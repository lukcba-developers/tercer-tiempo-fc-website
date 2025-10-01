import React, { useState } from 'react';
import './Team.css';

const Team = () => {
  const [selectedPosition, setSelectedPosition] = useState('all');

  const teamMembers = [
    // Arqueros
    {
      id: 1,
      name: 'Fede "La Muralla"',
      position: 'Arquero',
      positionCode: 'GK',
      age: 28,
      nickname: 'La Muralla',
      description: 'El loco que se tira a todo lo que viene. 300 penales atajados y contando.',
      stats: { saves: 145, cleanSheets: 8, penaltiesSaved: 12 },
      funFact: 'Nunca perdió un asado post-partido',
      avatar: '🧤',
      status: 'titular'
    },
    {
      id: 2,
      name: 'Nico "El Gato"',
      position: 'Arquero',
      positionCode: 'GK',
      age: 24,
      nickname: 'El Gato',
      description: 'Suplente que siempre está listo para saltar al arco.',
      stats: { saves: 67, cleanSheets: 3, penaltiesSaved: 4 },
      funFact: 'Estudia Veterinaria',
      avatar: '🐱',
      status: 'suplente'
    },

    // Defensores
    {
      id: 3,
      name: 'El Toti Rodríguez',
      position: 'Defensor',
      positionCode: 'DEF',
      age: 35,
      nickname: 'El Toti',
      description: 'Fundador, capitán y asador oficial. El corazón del equipo.',
      stats: { tackles: 89, blocks: 34, assists: 12 },
      funFact: 'Cocinó más de 100 asados para la banda',
      avatar: '👑',
      status: 'capitán'
    },
    {
      id: 4,
      name: 'Maxi "La Roca"',
      position: 'Defensor',
      positionCode: 'DEF',
      age: 30,
      nickname: 'La Roca',
      description: 'Central que no pasa una. Trabaja en construcción y se nota.',
      stats: { tackles: 112, blocks: 67, headers: 45 },
      funFact: 'Nunca fue expulsado',
      avatar: '🗿',
      status: 'titular'
    },
    {
      id: 5,
      name: 'Gonza "El Velocista"',
      position: 'Defensor',
      positionCode: 'DEF',
      age: 22,
      nickname: 'El Velocista',
      description: 'Lateral derecho que sube como un cohete y vuelve igual.',
      stats: { sprints: 156, crosses: 78, assists: 18 },
      funFact: 'Corrió una maratón',
      avatar: '💨',
      status: 'titular'
    },
    {
      id: 6,
      name: 'Charly "El Zurdo"',
      position: 'Defensor',
      positionCode: 'DEF',
      age: 26,
      nickname: 'El Zurdo',
      description: 'Lateral izquierdo con un centro que es un manjar.',
      stats: { crosses: 92, tackles: 67, assists: 14 },
      funFact: 'Toca la guitarra en una banda',
      avatar: '🎸',
      status: 'titular'
    },

    // Mediocampistas
    {
      id: 7,
      name: 'Juan "El Profe"',
      position: 'Mediocampista',
      positionCode: 'MID',
      age: 42,
      nickname: 'El Profe',
      description: 'DT, motivador y el cerebro del equipo. 10 copas ganadas.',
      stats: { passes: 234, assists: 28, goals: 8 },
      funFact: 'Es profesor de educación física',
      avatar: '🎓',
      status: 'dt'
    },
    {
      id: 8,
      name: 'Seba "El Motor"',
      position: 'Mediocampista',
      positionCode: 'MID',
      age: 27,
      nickname: 'El Motor',
      description: 'Volante central que no para de correr en todo el partido.',
      stats: { passes: 198, tackles: 87, assists: 16 },
      funFact: 'Nunca se cansó en un partido',
      avatar: '⚡',
      status: 'titular'
    },
    {
      id: 9,
      name: 'Pato "El Mago"',
      position: 'Mediocampista',
      positionCode: 'MID',
      age: 29,
      nickname: 'El Mago',
      description: 'Enganche puro. Cuando toca la pelota, pasan cosas lindas.',
      stats: { assists: 23, keyPasses: 156, goals: 12 },
      funFact: 'Trabajó en un circo de chico',
      avatar: '🎩',
      status: 'titular'
    },

    // Delanteros
    {
      id: 10,
      name: 'El Flaco "Goleador"',
      position: 'Delantero',
      positionCode: 'FWD',
      age: 25,
      nickname: 'Goleador',
      description: 'Centro delantero que la mete de todas las formas posibles.',
      stats: { goals: 34, shots: 89, assists: 11 },
      funFact: 'Hizo 5 goles en un partido',
      avatar: '⚽',
      status: 'titular'
    },
    {
      id: 11,
      name: 'Coki "El Rayo"',
      position: 'Delantero',
      positionCode: 'FWD',
      age: 23,
      nickname: 'El Rayo',
      description: 'Extremo derecho que engancha para adentro y la clava al ángulo.',
      stats: { goals: 18, dribbles: 67, assists: 19 },
      funFact: 'Juega con los dos pies igual',
      avatar: '⚡',
      status: 'titular'
    },
    {
      id: 12,
      name: 'Mati "El Piña"',
      position: 'Delantero',
      positionCode: 'FWD',
      age: 31,
      nickname: 'El Piña',
      description: 'Extremo izquierdo veterano con experiencia de sobra.',
      stats: { goals: 15, crosses: 78, assists: 22 },
      funFact: 'Jugó en inferiores de Talleres',
      avatar: '🍍',
      status: 'titular'
    }
  ];

  const positions = [
    { code: 'all', name: 'Todo el Plantel' },
    { code: 'GK', name: 'Arqueros' },
    { code: 'DEF', name: 'Defensores' },
    { code: 'MID', name: 'Mediocampistas' },
    { code: 'FWD', name: 'Delanteros' }
  ];

  const filteredMembers = selectedPosition === 'all'
    ? teamMembers
    : teamMembers.filter(member => member.positionCode === selectedPosition);

  const getStatusBadge = (status) => {
    const badges = {
      'capitán': { text: 'Capitán', class: 'captain' },
      'dt': { text: 'DT', class: 'coach' },
      'titular': { text: 'Titular', class: 'starter' },
      'suplente': { text: 'Suplente', class: 'substitute' }
    };
    return badges[status] || { text: status, class: 'default' };
  };

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="team-header">
          <span className="section-badge">⚽ La Banda</span>
          <h2 className="section-title">Formación Actual</h2>
          <p className="section-subtitle">
            Acá están los locos que se ponen la camiseta cada domingo.
            Desde el Toti que fundó esto hasta el pibe nuevo que recién se sumó.
          </p>
        </div>

        {/* Filtros por posición */}
        <div className="position-filters">
          {positions.map(position => (
            <button
              key={position.code}
              className={`filter-btn ${selectedPosition === position.code ? 'active' : ''}`}
              onClick={() => setSelectedPosition(position.code)}
            >
              {position.name}
            </button>
          ))}
        </div>

        {/* Estadísticas del plantel */}
        <div className="team-stats">
          <div className="stat-card">
            <span className="stat-number">15</span>
            <span className="stat-label">Jugadores Activos</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">27.5</span>
            <span className="stat-label">Edad Promedio</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">3°</span>
            <span className="stat-label">Puesto Copa Invierno</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">100%</span>
            <span className="stat-label">Ganas de Jugar</span>
          </div>
        </div>

        {/* Grilla de jugadores */}
        <div className="team-grid">
          {filteredMembers.map(member => (
            <div key={member.id} className={`player-card ${member.status}`}>
              <div className="player-header">
                <div className="player-avatar">{member.avatar}</div>
                <div className="player-badge">
                  <span className={`status-badge ${getStatusBadge(member.status).class}`}>
                    {getStatusBadge(member.status).text}
                  </span>
                </div>
              </div>

              <div className="player-info">
                <h3 className="player-name">{member.name}</h3>
                <span className="player-position">{member.position}</span>
                <span className="player-age">✦ {member.age} años</span>
              </div>

              <p className="player-description">{member.description}</p>

              <div className="player-stats">
                <h4>Números del Año:</h4>
                <div className="stats-grid">
                  {Object.entries(member.stats).map(([key, value]) => (
                    <div key={key} className="stat-item">
                      <span className="stat-value">{value}</span>
                      <span className="stat-name">{
                        key === 'goals' ? 'Goles' :
                        key === 'assists' ? 'Asistencias' :
                        key === 'saves' ? 'Atajadas' :
                        key === 'tackles' ? 'Tackles' :
                        key === 'passes' ? 'Pases' :
                        key === 'cleanSheets' ? 'Valla Invicta' :
                        key === 'penaltiesSaved' ? 'Penales' :
                        key === 'blocks' ? 'Bloqueos' :
                        key === 'headers' ? 'Cabezazos' :
                        key === 'sprints' ? 'Piques' :
                        key === 'crosses' ? 'Centros' :
                        key === 'keyPasses' ? 'Pases Clave' :
                        key === 'shots' ? 'Remates' :
                        key === 'dribbles' ? 'Gambetas' :
                        key
                      }</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="player-fun-fact">
                <span className="fun-fact-icon">💡</span>
                <span className="fun-fact-text">{member.funFact}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;