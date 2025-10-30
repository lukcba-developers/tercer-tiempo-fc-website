import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import './AdBanner.css';

/**
 * AdBanner Component - Google AdSense Integration
 *
 * Componente reutilizable para mostrar anuncios de Google AdSense
 * con lazy loading y soporte responsive.
 *
 * @param {string} slot - AdSense slot ID (ej: "1234567890")
 * @param {string} format - Formato del anuncio: "horizontal", "vertical", "square", "auto"
 * @param {string} size - Tamaño predefinido: "leaderboard", "rectangle", "skyscraper", "mobile"
 * @param {string} className - Clases CSS adicionales
 * @param {boolean} responsive - Si el anuncio debe ser responsive (default: true)
 * @param {string} testMode - Modo de prueba para desarrollo ("test" o null)
 */
const AdBanner = ({
  slot = '',
  format = 'auto',
  size = 'auto',
  className = '',
  responsive = true,
  testMode = null,
}) => {
  const adRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [adLoaded, setAdLoaded] = useState(false);

  // Lazy loading con Intersection Observer
  useEffect(() => {
    if (!adRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      {
        rootMargin: '200px', // Cargar 200px antes de que sea visible
        threshold: 0.01,
      }
    );

    const currentRef = adRef.current;
    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible]);

  // Cargar script de AdSense cuando el anuncio es visible (solo una vez)
  useEffect(() => {
    if (!isVisible || adLoaded || !slot) {
      return;
    }

    // Verificar que el ins element no tenga ya un anuncio cargado
    const insElement = adRef.current?.querySelector('.adsbygoogle');
    if (!insElement) {
      return;
    }

    // Verificar si ya tiene el atributo data-adsbygoogle-status (significa que ya fue procesado)
    if (insElement.getAttribute('data-adsbygoogle-status')) {
      setAdLoaded(true);
      return;
    }

    try {
      // Push ad to AdSense queue
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      setAdLoaded(true);
    } catch (error) {
      console.error('Error loading AdSense:', error);
      // Marcar como cargado incluso si hay error para evitar reintentos infinitos
      setAdLoaded(true);
    }
  }, [isVisible, slot, adLoaded]);

  // Mapeo de tamaños predefinidos
  const getSizeClass = () => {
    const sizeMap = {
      leaderboard: 'ad-leaderboard', // 728x90
      rectangle: 'ad-rectangle', // 300x250
      skyscraper: 'ad-skyscraper', // 160x600
      mobile: 'ad-mobile', // 320x100
      square: 'ad-square', // 250x250
      auto: 'ad-auto',
    };
    return sizeMap[size] || 'ad-auto';
  };

  // Modo de prueba para desarrollo
  if (testMode === 'test') {
    return (
      <div className={`ad-banner ad-test ${getSizeClass()} ${className}`} ref={adRef}>
        <div className="ad-label">Publicidad</div>
        <div className="ad-test-content">
          <div className="ad-test-icon">📢</div>
          <div className="ad-test-text">
            <strong>Espacio Publicitario</strong>
            <span>Google AdSense se mostrará aquí</span>
            <small>Slot: {slot || 'No configurado'}</small>
            <small>Tamaño: {size}</small>
          </div>
        </div>
      </div>
    );
  }

  // Si no hay slot configurado, mostrar placeholder
  if (!slot) {
    return (
      <div className={`ad-banner ad-placeholder ${getSizeClass()} ${className}`} ref={adRef}>
        <div className="ad-label">Publicidad</div>
        <div className="ad-placeholder-content">
          <p>⚠️ AdSense no configurado</p>
          <small>Agregá tu slot ID en el componente</small>
        </div>
      </div>
    );
  }

  return (
    <div className={`ad-banner ${getSizeClass()} ${className}`} ref={adRef}>
      <div className="ad-label">Publicidad</div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-7749305087095261" // ✅ Publisher ID configurado
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
};

AdBanner.propTypes = {
  slot: PropTypes.string,
  format: PropTypes.oneOf(['auto', 'horizontal', 'vertical', 'rectangle', 'fluid']),
  size: PropTypes.oneOf(['leaderboard', 'rectangle', 'skyscraper', 'mobile', 'square', 'auto']),
  className: PropTypes.string,
  responsive: PropTypes.bool,
  testMode: PropTypes.oneOf(['test', null]),
};

export default AdBanner;
