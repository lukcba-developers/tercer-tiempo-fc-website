import React from 'react';
import PropTypes from 'prop-types';
import './LoadingSpinner.css';

/**
 * Componente LoadingSpinner
 * Spinner de carga reutilizable con diferentes tamaños y variantes
 */
const LoadingSpinner = ({ size = 'medium', variant = 'primary', fullscreen = false }) => {
  const spinner = (
    <div className={`loading-spinner loading-spinner--${size} loading-spinner--${variant}`}>
      <div className="spinner-circle"></div>
      <div className="spinner-text">Cargando...</div>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="loading-spinner-fullscreen">
        <div className="loading-spinner-container">{spinner}</div>
      </div>
    );
  }

  return spinner;
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  variant: PropTypes.oneOf(['primary', 'secondary', 'light', 'dark']),
  fullscreen: PropTypes.bool,
};

export default LoadingSpinner;
