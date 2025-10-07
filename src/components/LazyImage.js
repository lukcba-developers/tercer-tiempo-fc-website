import React from 'react';
import PropTypes from 'prop-types';

/**
 * Componente de imagen optimizada con lazy loading y soporte WebP
 * Usa loading="lazy" nativo del navegador para mejor performance
 */
const LazyImage = ({ src, alt, className, width, height, priority = false, ...props }) => {
  // Convert image path to WebP
  const getWebPPath = (originalPath) => {
    if (!originalPath) {
      return null;
    }
    return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  const webpSrc = getWebPPath(src);

  return (
    <picture>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...props}
      />
    </picture>
  );
};

LazyImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  priority: PropTypes.bool,
};

export default LazyImage;
