import React, { memo } from 'react';
import PropTypes from 'prop-types';

/**
 * PlayerCard Component - Memoized for performance
 * Individual player card with stats and info
 */
const PlayerCard = memo(({ member, getStatusBadge, getStatLabel }) => {
  return (
    <div className={`player-card ${member.status}`}>
      <div className="player-header">
        <div className="player-avatar" aria-hidden="true">
          {member.avatar}
        </div>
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
              <span className="stat-name">{getStatLabel(key)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="player-fun-fact">
        <span className="fun-fact-icon" aria-hidden="true">
          💡
        </span>
        <span className="fun-fact-text">{member.funFact}</span>
      </div>
    </div>
  );
});

PlayerCard.displayName = 'PlayerCard';

PlayerCard.propTypes = {
  member: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    position: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    avatar: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    stats: PropTypes.object.isRequired,
    funFact: PropTypes.string.isRequired,
  }).isRequired,
  getStatusBadge: PropTypes.func.isRequired,
  getStatLabel: PropTypes.func.isRequired,
};

export default PlayerCard;
