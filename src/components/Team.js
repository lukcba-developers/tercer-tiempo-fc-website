import React, { useState, useCallback, useEffect } from 'react';
import { STATUS_BADGES, STAT_LABELS } from '../data/team';
import { useTeamFilters } from '../hooks';
import { loadAndValidateJSON, validatePlantelJSON } from '../utils/jsonValidation';
import { useCountUp } from '../hooks/useIntersectionObserver';
import PlayerCard from './Team/PlayerCard';
import AccordionTeam from './Team/AccordionTeam';
import FadeIn from './FadeIn';
import { TeamSkeleton } from './common/Skeleton/Skeleton';
import './Team.css';

const Team = () => {
  const [viewMode, setViewMode] = useState('accordion'); // 'accordion' o 'grid'
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamStats, setTeamStats] = useState({
    activePlayers: 0,
    averageAge: '-',
    tournamentPosition: '-',
    willToPlay: '100%',
  });
  const [loading, setLoading] = useState(true);

  // Hook para animar el contador de jugadores activos
  const [countRef, activePlayersCount] = useCountUp(teamStats.activePlayers, 1500);

  const positions = [
    { code: 'all', name: 'Todo el Plantel' },
    { code: 'GK', name: 'Arqueros' },
    { code: 'DEF', name: 'Defensores' },
    { code: 'MID', name: 'Mediocampistas' },
    { code: 'FWD', name: 'Delanteros' },
  ];

  // Cargar datos del plantel desde JSON
  useEffect(() => {
    const cargarPlantel = async () => {
      setLoading(true);
      const result = await loadAndValidateJSON('/plantel.json', validatePlantelJSON);

      if (result.success && result.data) {
        // Mapear jugadores del JSON al formato esperado por el componente
        const jugadoresMapeados = result.data.jugadores.map((jugador) => ({
          id: jugador.id,
          name: jugador.nombreCompleto,
          nickname: jugador.apodo,
          position: mapearPosicion(jugador.posicion),
          positionName: jugador.posicion,
          number: jugador.numero,
          photo: jugador.foto,
          description: jugador.descripcion,
          descriptionShort: jugador.descripcionCorta,
          // Stats eliminadas del JSON - ya no se muestran en las tarjetas
          stats: {},
          status: jugador.activo ? 'active' : 'inactive',
        }));

        setTeamMembers(jugadoresMapeados);

        // Actualizar estadísticas del equipo
        const estadisticas = result.data.estadisticasEquipo;
        setTeamStats({
          activePlayers: estadisticas.totalJugadores,
          averageAge: estadisticas.promedioEdad || '-',
          tournamentPosition: '4º',
          willToPlay: '100%',
        });
      }

      setLoading(false);
    };

    cargarPlantel();
  }, []);

  // Mapear posición del JSON al código usado en el componente
  const mapearPosicion = (posicion) => {
    const mapeo = {
      Arquero: 'GK',
      Defensa: 'DEF',
      Mediocampista: 'MID',
      Delantero: 'FWD',
    };
    return mapeo[posicion] || 'MID';
  };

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
        )}

        {/* Estadísticas del plantel */}
        <div className="team-stats" ref={countRef}>
          <FadeIn direction="up" delay={0}>
            <div className="stat-card">
              <span className="stat-number">{activePlayersCount}</span>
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
