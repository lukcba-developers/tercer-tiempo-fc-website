import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Componente de imagen con manejo de errores y fallback automático
 * Previene imágenes rotas y muestra alternativas elegantes
 */
const SafeImage = ({ src, alt, fallbackSrc, fallbackIcon, className, onLoad, ...props }) => {
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleImageLoad = (e) => {
    setLoading(false);
    setImageError(false);
    if (onLoad) {
      onLoad(e);
    }
  };

  const handleImageError = () => {
    setLoading(false);
    setImageError(true);
  };

  // Si hay error y existe fallbackSrc, usarlo
  if (imageError && fallbackSrc) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        className={className}
        onLoad={handleImageLoad}
        onError={() => setImageError(true)}
        {...props}
      />
    );
  }

  // Si hay error y existe fallbackIcon, mostrarlo
  if (imageError && fallbackIcon) {
    return (
      <div className={`${className} safe-image-fallback`} {...props}>
        <span className="fallback-icon">{fallbackIcon}</span>
      </div>
    );
  }

  // Si hay error y no hay fallback, mostrar placeholder
  if (imageError) {
    return (
      <div className={`${className} safe-image-placeholder`} {...props}>
        <span className="placeholder-text">📷</span>
      </div>
    );
  }

  // Renderizar imagen normal
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${loading ? 'loading' : 'loaded'}`}
      onLoad={handleImageLoad}
      onError={handleImageError}
      {...props}
    />
  );
};

SafeImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  fallbackSrc: PropTypes.string,
  fallbackIcon: PropTypes.string,
  className: PropTypes.string,
  onLoad: PropTypes.func,
};

SafeImage.defaultProps = {
  fallbackSrc: null,
  fallbackIcon: null,
  className: '',
  onLoad: null,
};

export default SafeImage;
