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
  const statusBadge = getStatusBadge(member.status);

  return (
    <div className={`player-card ${member.status} ${member.injured ? 'is-injured' : ''}`}>
      {/* Barra superior de estado para jugadores lesionados */}
      {member.injured && (
        <div className="player-card-status-bar" aria-hidden="true">
          <span className="status-bar-icon">🚑</span>
          <span className="status-bar-text">Jugador Lesionado</span>
        </div>
      )}

      <div className="player-card-inner">
        {/* Left side - Avatar y badge */}
        <div className="player-header">
          <div className="player-avatar-container">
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
              {/* Badge de lesión superpuesto en el avatar */}
              {member.injured && (
                <div className="injury-overlay" aria-hidden="true" title="Lesionado">
                  <span className="injury-overlay-icon">🚑</span>
                </div>
              )}
            </div>
          </div>

          <div className="player-badge-container">
            <span
              className={`status-badge status-badge-${statusBadge.class}`}
              aria-label={`Estado: ${statusBadge.text}`}
            >
              {statusBadge.text}
            </span>
          </div>
        </div>

        {/* Right side - Toda la info */}
        <div className="player-content">
          {/* Mensaje de lesión destacado - arriba de todo */}
          {member.injured && (
            <div className="injury-notice" role="alert" aria-live="polite">
              <div className="injury-notice-icon">
                <span>🚑</span>
              </div>
              <div className="injury-notice-content">
                <strong className="injury-notice-title">No Disponible</strong>
                <p className="injury-notice-description">
                  El jugador está recuperándose y no puede participar en los partidos
                </p>
              </div>
            </div>
          )}

          <div className="player-info">
            <div className="player-info-header">
              <h3 className="player-name">
                <span className="player-name-text">{member.name}</span>
                {member.number && (
                  <span className="player-number" aria-label={`Número ${member.number}`}>
                    #{member.number}
                  </span>
                )}
              </h3>
              {member.nickname && (
                <span className="player-nickname" aria-label={`Apodo: ${member.nickname}`}>
                  "{member.nickname}"
                </span>
              )}
            </div>

            <div className="player-position-container">
              <span
                className="player-position"
                aria-label={`Posición: ${member.positionName || member.position}`}
              >
                {member.positionName || member.position}
              </span>
            </div>
          </div>

          {member.description && (
            <div className="player-description-container">
              <div
                className="player-description"
                dangerouslySetInnerHTML={{
                  __html: member.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            </div>
          )}
        </div>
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
