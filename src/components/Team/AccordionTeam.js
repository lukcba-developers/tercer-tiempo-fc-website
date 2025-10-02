import { useState } from 'react';
import PropTypes from 'prop-types';
import PlayerCard from './PlayerCard';
import './AccordionTeam.css';

const POSITION_CONFIG = {
  GK: { emoji: '🧤', label: 'Arqueros' },
  DEF: { emoji: '🛡️', label: 'Defensores' },
  MID: { emoji: '⚡', label: 'Mediocampistas' },
  FWD: { emoji: '🎯', label: 'Delanteros' },
};

const AccordionTeam = ({ members, getStatusBadge, getStatLabel }) => {
  // Agrupar por posición
  const groupedMembers = members.reduce((acc, member) => {
    const position = member.position;
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(member);
    return acc;
  }, {});

  // Ordenar posiciones: GK, DEF, MID, FWD
  const orderedPositions = ['GK', 'DEF', 'MID', 'FWD'].filter(
    (pos) => groupedMembers[pos] && groupedMembers[pos].length > 0
  );

  // Expandir la primera posición por defecto
  const [expandedPosition, setExpandedPosition] = useState(orderedPositions[0] || null);

  const togglePosition = (position) => {
    setExpandedPosition(expandedPosition === position ? null : position);
  };

  return (
    <div className="accordion-team">
      {orderedPositions.map((position) => {
        const players = groupedMembers[position];
        const config = POSITION_CONFIG[position];
        const isExpanded = expandedPosition === position;

        return (
          <div key={position} className={`accordion-section ${isExpanded ? 'expanded' : ''}`}>
            <button
              className={`accordion-header ${isExpanded ? 'active' : ''}`}
              onClick={() => togglePosition(position)}
              aria-expanded={isExpanded}
              aria-label={`${isExpanded ? 'Ocultar' : 'Mostrar'} ${config.label}`}
            >
              <span className="position-label">
                <span className="position-emoji">{config.emoji}</span>
                <span className="position-text">
                  {config.label} ({players.length})
                </span>
              </span>
              <span className="accordion-icon" aria-hidden="true">
                {isExpanded ? '▲' : '▼'}
              </span>
            </button>

            {isExpanded && (
              <div className="accordion-content">
                <div className="players-grid">
                  {players.map((player) => (
                    <PlayerCard
                      key={player.id}
                      member={player}
                      getStatusBadge={getStatusBadge}
                      getStatLabel={getStatLabel}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

AccordionTeam.propTypes = {
  members: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      position: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      nickname: PropTypes.string,
      age: PropTypes.number,
      status: PropTypes.string,
      stats: PropTypes.object,
    })
  ).isRequired,
  getStatusBadge: PropTypes.func.isRequired,
  getStatLabel: PropTypes.func.isRequired,
};

export default AccordionTeam;
