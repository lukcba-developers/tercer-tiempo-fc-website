import React from 'react';
import PropTypes from 'prop-types';
import './ErrorFallback.css';

/**
 * Error Fallback UI Component
 */
const ErrorFallbackComponent = ({ error, errorInfo, resetError }) => {
  return (
    <div className="error-fallback">
      <div className="error-fallback-content">
        <div className="error-icon">⚠️</div>
        <h2 className="error-title">¡Uy, se rompió algo! 😅</h2>
        <p className="error-message">
          Parece que la pelota se salió de la cancha... Dale que volvemos enseguida.
        </p>

        {process.env.NODE_ENV === 'development' && error && (
          <details className="error-details">
            <summary>Detalles técnicos (solo en desarrollo)</summary>
            <div className="error-stack">
              <h4>Error:</h4>
              <pre>{error.toString()}</pre>
              {errorInfo && (
                <>
                  <h4>Stack Trace:</h4>
                  <pre>{errorInfo.componentStack}</pre>
                </>
              )}
            </div>
          </details>
        )}

        <div className="error-actions">
          <button onClick={resetError} className="btn btn-primary">
            Volver a intentar
          </button>
          <button onClick={() => (window.location.href = '/')} className="btn btn-outline">
            Volver al inicio
          </button>
        </div>

        <div className="error-help">
          <p>Si el problema persiste, contactanos por WhatsApp</p>
          <a
            href="https://wa.me/5493512345678?text=Hola!%20Tengo%20un%20problema%20en%20la%20web"
            className="btn btn-gold btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            📱 Contactar Soporte
          </a>
        </div>
      </div>
    </div>
  );
};

ErrorFallbackComponent.propTypes = {
  error: PropTypes.object,
  errorInfo: PropTypes.object,
  resetError: PropTypes.func.isRequired,
};

// Memoize to prevent unnecessary re-renders
export const ErrorFallback = React.memo(ErrorFallbackComponent);

export default ErrorFallback;
