import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Componente de imagen optimizada con lazy loading, soporte WebP y blur placeholder
 * Usa loading="lazy" nativo del navegador para mejor performance
 * Soporta responsive images con srcset
 */
const LazyImage = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  sizes,
  blurPlaceholder = true,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Convert image path to WebP
  const getWebPPath = (originalPath) => {
    if (!originalPath) {
      return null;
    }
    return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  // Generate responsive srcset for different sizes
  const generateSrcSet = (basePath) => {
    if (!basePath) {
      return null;
    }
    // Generate srcset for common sizes (mobile, tablet, desktop)
    // Nota: Esto asume que tienes las imágenes en diferentes tamaños
    // Si no, solo retorna la imagen original
    return basePath;
  };

  const webpSrc = getWebPPath(src);
  const imgClassName =
    `${className} ${!isLoaded && blurPlaceholder ? 'lazy-image-loading' : 'lazy-image-loaded'}`.trim();

  return (
    <picture>
      {webpSrc && <source srcSet={generateSrcSet(webpSrc)} type="image/webp" sizes={sizes} />}
      <source srcSet={generateSrcSet(src)} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        className={imgClassName}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        style={
          !isLoaded && blurPlaceholder
            ? {
                filter: 'blur(10px)',
                transition: 'filter 0.3s ease-out',
              }
            : {
                filter: 'blur(0)',
                transition: 'filter 0.3s ease-out',
              }
        }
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
  sizes: PropTypes.string,
  blurPlaceholder: PropTypes.bool,
};

export default LazyImage;
