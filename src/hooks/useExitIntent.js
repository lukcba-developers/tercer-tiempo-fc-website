import { useState, useEffect } from 'react';

/**
 * Custom hook para detectar cuando el usuario está por abandonar la página
 * Útil para mostrar popups de última oportunidad (exit-intent)
 */
const useExitIntent = (enabled = true, delay = 0) => {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    if (!enabled || hasShown) {
      return;
    }

    // Detectar movimiento del mouse hacia arriba (salida del viewport)
    const handleMouseLeave = (e) => {
      // Solo si el mouse sale por la parte superior
      if (e.clientY <= 0) {
        setTimeout(() => {
          setShowExitIntent(true);
          setHasShown(true);
        }, delay);
      }
    };

    // Agregar event listener
    document.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, hasShown, delay]);

  const hideExitIntent = () => {
    setShowExitIntent(false);
  };

  const resetExitIntent = () => {
    setHasShown(false);
    setShowExitIntent(false);
  };

  return {
    showExitIntent,
    hideExitIntent,
    resetExitIntent,
    hasShown,
  };
};

export default useExitIntent;
