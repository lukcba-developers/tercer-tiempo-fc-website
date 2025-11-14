import React, { memo } from 'react';
import PropTypes from 'prop-types';
import SafeImage from '../common/SafeImage';

/**
 * Genera iniciales a partir del nombre
 */
const getInitials = (name) => {
  if (!name) {
    return '?';
  }
  const words = name.split(' ').filter(Boolean);
  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
};

/**
 * PlayerCard Component - Memoized for performance
 * Individual player card with stats and info
 */
const PlayerCard = memo(({ member, getStatusBadge }) => {
  return (
    <div className={`player-card ${member.status}`}>
      {/* Left side - Avatar y badge */}
      <div className="player-header">
        <div className="player-avatar-wrapper" aria-hidden="true">
          {member.photo ? (
            <SafeImage
              src={member.photo}
              alt={member.name}
              className="player-avatar-photo"
              fallbackIcon={`${getInitials(member.name)} ⚽`}
            />
          ) : (
            <div className="player-avatar-fallback">
              <span className="avatar-initials">{getInitials(member.name)}</span>
              <span className="avatar-emoji">⚽</span>
            </div>
          )}
        </div>
        <div className="player-badge">
          <span className={`status-badge ${getStatusBadge(member.status).class}`}>
            {getStatusBadge(member.status).text}
          </span>
        </div>
      </div>

      {/* Right side - Toda la info */}
      <div className="player-content">
        <div className="player-info">
          <h3 className="player-name">
            {member.name}
            {member.number && <span className="player-number">#{member.number}</span>}
          </h3>
          {member.nickname && <span className="player-nickname">"{member.nickname}"</span>}
          <span className="player-position">{member.positionName || member.position}</span>
        </div>

        {/* Mensaje de lesión */}
        {member.injured && (
          <div className="injury-notice" role="alert">
            <span className="injury-icon">🚑</span>
            <div className="injury-text">
              <strong>No disponible para jugar</strong>
              <span>Recuperándose de lesión</span>
            </div>
          </div>
        )}

        {member.description && (
          <div
            className="player-description"
            dangerouslySetInnerHTML={{
              __html: member.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
            }}
          />
        )}
      </div>
    </div>
  );
});

PlayerCard.displayName = 'PlayerCard';

PlayerCard.propTypes = {
  member: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    nickname: PropTypes.string,
    position: PropTypes.string.isRequired,
    positionName: PropTypes.string,
    number: PropTypes.number,
    photo: PropTypes.string,
    status: PropTypes.string.isRequired,
    description: PropTypes.string,
    descriptionShort: PropTypes.string,
    stats: PropTypes.object,
    injured: PropTypes.bool,
  }).isRequired,
  getStatusBadge: PropTypes.func.isRequired,
};

export default PlayerCard;
