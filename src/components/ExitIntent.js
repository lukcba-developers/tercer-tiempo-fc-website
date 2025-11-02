import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import useAnalytics from '../hooks/useAnalytics';
import './ExitIntent.css';

/**
 * Modal de Exit Intent - Captura usuarios antes de abandonar
 * Optimizado para conversión de sponsors
 */
const ExitIntent = ({ show, onClose }) => {
  const navigate = useNavigate();
  const { trackEvent } = useAnalytics();

  if (!show) {
    return null;
  }

  const handleCTA = () => {
    trackEvent('exit_intent_cta_click', {
      event_category: 'conversion',
      event_label: 'exit_intent_sponsor',
    });
    navigate('/bancanos');
    onClose();
  };

  const handleSecondary = () => {
    trackEvent('exit_intent_dismiss', {
      event_category: 'engagement',
      event_label: 'exit_intent_continue',
    });
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleSecondary();
    }
  };

  const handleBackdropKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleSecondary();
    }
  };

  return (
    <div
      className="exit-intent-modal"
      onClick={handleBackdropClick}
      onKeyDown={handleBackdropKeyDown}
      role="presentation"
    >
      <div
        className="exit-intent-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-intent-title"
      >
        <button className="exit-intent-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>

        <div className="exit-intent-icon">⚽</div>

        <h2 id="exit-intent-title" className="exit-intent-title">
          ¡Esperá un toque, che!
        </h2>

        <p className="exit-intent-message">
          ¿Te vas sin conocer cómo podés ser parte de{' '}
          <span className="exit-intent-highlight">Tercer Tiempo FC</span>?
        </p>

        <div className="exit-intent-benefits">
          <ul>
            <li>Visibilidad en nuestra comunidad de +50 miembros activos</li>
            <li>Networking con empresas locales de Despeñaderos</li>
            <li>Paquetes desde $5.000/mes</li>
            <li>Tu marca en nuestras camisetas y redes sociales</li>
          </ul>
        </div>

        <div className="exit-intent-actions">
          <button className="exit-intent-cta" onClick={handleCTA}>
            Ver Paquetes de Sponsors
          </button>
          <button className="exit-intent-secondary" onClick={handleSecondary}>
            Seguir navegando
          </button>
        </div>
      </div>
    </div>
  );
};

ExitIntent.propTypes = {
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ExitIntent;
