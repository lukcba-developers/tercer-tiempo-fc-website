import React, { useState, useCallback } from 'react';
import { teamMembers, STATUS_BADGES, STAT_LABELS, teamStats } from '../data/team';
import { useTeamFilters } from '../hooks';
import PlayerCard from './Team/PlayerCard';
import './Team.css';

const Team = () => {
  const [selectedPosition, setSelectedPosition] = useState('all');

  const positions = [
    { code: 'all', name: 'Todo el Plantel' },
    { code: 'GK', name: 'Arqueros' },
    { code: 'DEF', name: 'Defensores' },
    { code: 'MID', name: 'Mediocampistas' },
    { code: 'FWD', name: 'Delanteros' },
  ];

  // Use custom hook for filtering
  const filteredMembers = useTeamFilters(teamMembers, selectedPosition);

  // Memoized filter handler
  const handlePositionChange = useCallback((code) => {
    setSelectedPosition(code);
  }, []);

  const getStatusBadge = useCallback(
    (status) => STATUS_BADGES[status] || { text: status, class: 'default' },
    []
  );

  const getStatLabel = useCallback((key) => STAT_LABELS[key] || key, []);

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="team-header">
          <span className="section-badge">⚽ La Banda</span>
          <h2 className="section-title">Formación Actual</h2>
          <p className="section-subtitle">
            Acá están los locos que se ponen la camiseta cada domingo. Desde el Toti que fundó esto
            hasta el pibe nuevo que recién se sumó.
          </p>
        </div>

        {/* Filtros por posición */}
        <div className="position-filters">
          {positions.map((position) => (
            <button
              key={position.code}
              className={`filter-btn ${selectedPosition === position.code ? 'active' : ''}`}
              onClick={() => handlePositionChange(position.code)}
              aria-pressed={selectedPosition === position.code}
              aria-label={`Filtrar por ${position.name}`}
            >
              {position.name}
            </button>
          ))}
        </div>

        {/* Estadísticas del plantel */}
        <div className="team-stats">
          <div className="stat-card">
            <span className="stat-number">{teamStats.activePlayers}</span>
            <span className="stat-label">Jugadores Activos</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{teamStats.averageAge}</span>
            <span className="stat-label">Edad Promedio</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{teamStats.tournamentPosition}</span>
            <span className="stat-label">Puesto Copa Invierno</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{teamStats.willToPlay}</span>
            <span className="stat-label">Ganas de Jugar</span>
          </div>
        </div>

        {/* Grilla de jugadores */}
        <div className="team-grid">
          {filteredMembers.map((member) => (
            <PlayerCard
              key={member.id}
              member={member}
              getStatusBadge={getStatusBadge}
              getStatLabel={getStatLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
