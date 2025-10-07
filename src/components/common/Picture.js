import React from 'react';
import PropTypes from 'prop-types';

/**
 * Picture component with WebP support and fallback
 * Automatically uses WebP when supported, falls back to original format
 */
const Picture = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  width,
  height,
  style = {},
  onLoad,
  onError,
}) => {
  // Convert image path to WebP
  const getWebPPath = (originalPath) => {
    return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  const webpSrc = getWebPPath(src);

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        width={width}
        height={height}
        style={style}
        onLoad={onLoad}
        onError={onError}
      />
    </picture>
  );
};

Picture.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  loading: PropTypes.oneOf(['lazy', 'eager']),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  style: PropTypes.object,
  onLoad: PropTypes.func,
  onError: PropTypes.func,
};

export default Picture;
