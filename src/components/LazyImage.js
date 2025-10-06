import React from 'react';

/**
 * Componente de imagen optimizada con lazy loading
 * Usa loading="lazy" nativo del navegador para mejor performance
 */
const LazyImage = ({ src, alt, className, width, height, priority = false, ...props }) => {
  return (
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
  );
};

export default LazyImage;
