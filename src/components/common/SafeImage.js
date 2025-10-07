import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Componente de imagen con manejo de errores, fallback automático y soporte WebP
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

  // Convert image path to WebP
  const getWebPPath = (originalPath) => {
    if (!originalPath) {
      return null;
    }
    return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  const webpSrc = getWebPPath(src);
  const webpFallbackSrc = getWebPPath(fallbackSrc);

  // Si hay error y existe fallbackSrc, usarlo
  if (imageError && fallbackSrc) {
    return (
      <picture>
        {webpFallbackSrc && <source srcSet={webpFallbackSrc} type="image/webp" />}
        <img
          src={fallbackSrc}
          alt={alt}
          className={className}
          onLoad={handleImageLoad}
          onError={() => setImageError(true)}
          {...props}
        />
      </picture>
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

  // Renderizar imagen normal con soporte WebP
  return (
    <picture>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loading ? 'loading' : 'loaded'}`}
        onLoad={handleImageLoad}
        onError={handleImageError}
        {...props}
      />
    </picture>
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
