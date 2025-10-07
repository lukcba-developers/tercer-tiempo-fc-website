import { useEffect, useState, useRef } from 'react';

/**
 * Custom hook para detectar cuando un elemento entra en el viewport
 * Ideal para animaciones al hacer scroll
 *
 * @param {Object} options - Opciones del Intersection Observer
 * @param {number} options.threshold - Porcentaje de visibilidad para activar (0-1)
 * @param {string} options.rootMargin - Margen adicional para la detección
 * @param {boolean} options.triggerOnce - Solo activar la primera vez (default: true)
 * @returns {[React.RefObject, boolean]} - [ref para el elemento, isVisible]
 */
export const useIntersectionObserver = ({
  threshold = 0.1,
  rootMargin = '0px',
  triggerOnce = true,
} = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;

        if (isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [elementRef, isVisible];
};

/**
 * Custom hook para animar contadores numéricos
 * Se activa cuando el elemento entra en el viewport
 *
 * @param {number} end - Número final del contador
 * @param {number} duration - Duración de la animación en ms
 * @param {number} start - Número inicial (default: 0)
 * @returns {[React.RefObject, number]} - [ref para el elemento, valor actual]
 */
export const useCountUp = (end, duration = 2000, start = 0) => {
  const [elementRef, isVisible] = useIntersectionObserver({
    threshold: 0.5,
    triggerOnce: true,
  });

  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) {
        startTimestamp = timestamp;
      }
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      const currentCount = Math.floor(progress * (end - start) + start);
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, end, duration, start]);

  return [elementRef, count];
};

export default useIntersectionObserver;
