import React, { useState, useCallback } from 'react';
import { useTeamFilters } from '../hooks';
import { useJsonData } from '../hooks/useJsonData';
import { validatePlantelJSON } from '../utils/jsonValidation';
import { mapTeamData, POSITION_FILTER_OPTIONS, getStatusBadge, getStatLabel } from '../utils/team';
import PlayerCard from './Team/PlayerCard';
import AccordionTeam from './Team/AccordionTeam';
import FadeIn from './FadeIn';
import { TeamSkeleton } from './common/Skeleton/Skeleton';
import './Team.css';

const Team = () => {
  const [viewMode, setViewMode] = useState('accordion'); // 'accordion' o 'grid'
  const [selectedPosition, setSelectedPosition] = useState('all');

  // Cargar datos del plantel usando hook genérico
  const { data, loading } = useJsonData('/plantel.json', validatePlantelJSON, mapTeamData);

  // Extraer teamMembers y teamStats de los datos cargados
  const teamMembers = data?.teamMembers || [];
  const teamStats = data?.teamStats || {
    activePlayers: 0,
    averageAge: '-',
    tournamentPosition: '-',
    willToPlay: '100%',
  };

  // Use custom hook for filtering
  const filteredMembers = useTeamFilters(teamMembers, selectedPosition);

  // Memoized filter handler
  const handlePositionChange = useCallback((code) => {
    setSelectedPosition(code);
  }, []);

  // Mostrar loading con skeleton
  if (loading) {
    return (
      <section id="team" className="team section">
        <div className="container">
          <div className="team-header">
            <span className="section-badge">⚽ La Banda</span>
            <h2 className="section-title">Formación Actual</h2>
            <p className="section-subtitle">
              Acá están los locos que se ponen la camiseta cada sábado.
            </p>
          </div>
          <TeamSkeleton />
        </div>
      </section>
    );
  }

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="team-header">
          <span className="section-badge">⚽ La Banda</span>
          <h2 className="section-title">Formación Actual</h2>
          <p className="section-subtitle">
            Acá están los locos que se ponen la camiseta cada sábado. Desde el Toti que fundó esto
            hasta el pibe nuevo que recién se sumó.
          </p>
        </div>

        {/* Toggle de vista */}
        <div className="view-toggle">
          <button
            onClick={() => setViewMode('accordion')}
            className={`toggle-btn ${viewMode === 'accordion' ? 'active' : ''}`}
            aria-pressed={viewMode === 'accordion'}
            aria-label="Vista por posición"
          >
            Por Posición
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            aria-pressed={viewMode === 'grid'}
            aria-label="Vista en grilla"
          >
            Ver Todos
          </button>
        </div>

        {/* Filtros por posición - solo en modo grid */}
        {viewMode === 'grid' && (
          <div className="position-filters">
            {POSITION_FILTER_OPTIONS.map((position) => (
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
        )}

        {/* Estadísticas del plantel */}
        <div className="team-stats">
          <FadeIn direction="up" delay={0}>
            <div className="stat-card">
              <span className="stat-number">{teamStats.activePlayers}</span>
              <span className="stat-label">Jugadores Activos</span>
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={100}>
            <div className="stat-card">
              <span className="stat-number">{teamStats.tournamentPosition}</span>
              <span className="stat-label">Puesto Copa Invierno</span>
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={200}>
            <div className="stat-card">
              <span className="stat-number">{teamStats.willToPlay}</span>
              <span className="stat-label">Ganas de Jugar</span>
            </div>
          </FadeIn>
        </div>

        {/* Renderizado condicional según modo de vista */}
        {viewMode === 'accordion' ? (
          <AccordionTeam
            members={teamMembers}
            getStatusBadge={getStatusBadge}
            getStatLabel={getStatLabel}
          />
        ) : (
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
        )}
      </div>
    </section>
  );
};

export default Team;
