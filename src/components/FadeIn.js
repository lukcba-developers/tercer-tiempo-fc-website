import React from 'react';
import PropTypes from 'prop-types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './FadeIn.css';

/**
 * Componente wrapper para animar elementos con fade-in al hacer scroll
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Contenido a animar
 * @param {string} props.direction - Dirección de la animación: 'up', 'down', 'left', 'right' (default: 'up')
 * @param {number} props.delay - Delay de la animación en ms (default: 0)
 * @param {number} props.duration - Duración de la animación en ms (default: 600)
 * @param {number} props.threshold - Umbral de visibilidad (0-1) (default: 0.1)
 * @param {string} props.className - Clases CSS adicionales
 */
const FadeIn = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 600,
  threshold = 0.1,
  className = '',
}) => {
  const [elementRef, isVisible] = useIntersectionObserver({
    threshold,
    triggerOnce: true,
  });

  return (
    <div
      ref={elementRef}
      className={`fade-in fade-in--${direction} ${isVisible ? 'fade-in--visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
};

FadeIn.propTypes = {
  children: PropTypes.node.isRequired,
  direction: PropTypes.oneOf(['up', 'down', 'left', 'right']),
  delay: PropTypes.number,
  duration: PropTypes.number,
  threshold: PropTypes.number,
  className: PropTypes.string,
};

export default FadeIn;
