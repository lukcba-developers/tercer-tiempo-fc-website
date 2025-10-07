import React from 'react';
import PropTypes from 'prop-types';
import './Skeleton.css';

/**
 * Componente Skeleton para estados de carga
 * Muestra un placeholder animado mientras se cargan los datos
 */
const Skeleton = ({
  variant = 'text',
  width = '100%',
  height,
  borderRadius,
  animation = 'pulse',
  className = '',
}) => {
  const style = {
    width,
    height: height || (variant === 'text' ? '1em' : variant === 'circular' ? '40px' : '200px'),
    borderRadius:
      borderRadius || (variant === 'circular' ? '50%' : variant === 'rectangular' ? '4px' : '4px'),
  };

  return (
    <div
      className={`skeleton skeleton--${variant} skeleton--${animation} ${className}`}
      style={style}
      aria-label="Cargando..."
      role="status"
    />
  );
};

Skeleton.propTypes = {
  variant: PropTypes.oneOf(['text', 'circular', 'rectangular']),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  borderRadius: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  animation: PropTypes.oneOf(['pulse', 'wave', 'none']),
  className: PropTypes.string,
};

/**
 * Skeleton para tarjeta de jugador
 */
export const PlayerCardSkeleton = () => {
  return (
    <div className="player-card-skeleton">
      <div className="skeleton-header">
        <Skeleton variant="circular" width="80px" height="80px" />
      </div>
      <div className="skeleton-body">
        <Skeleton variant="text" width="60%" height="24px" className="skeleton-title" />
        <Skeleton variant="text" width="40%" height="16px" className="skeleton-subtitle" />
        <div className="skeleton-stats">
          <Skeleton variant="rectangular" width="100%" height="12px" />
          <Skeleton variant="rectangular" width="100%" height="12px" />
          <Skeleton variant="rectangular" width="80%" height="12px" />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton para sección completa de Team
 */
export const TeamSkeleton = () => {
  return (
    <div className="team-skeleton">
      <div className="skeleton-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <PlayerCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default Skeleton;
