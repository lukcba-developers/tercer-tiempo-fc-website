import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

/**
 * LazyImage Component with Intersection Observer and WebP support
 * Loads images only when they enter the viewport
 * Automatically uses WebP when supported, falls back to original format
 */
const LazyImage = ({ src, alt, className, placeholder = '/placeholder.png' }) => {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);

  // Convert image path to WebP
  const getWebPPath = (originalPath) => {
    if (originalPath === placeholder) {
      return originalPath;
    }
    return originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  useEffect(() => {
    if (!imgRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setImageSrc(src);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before the image is visible
      }
    );

    observer.observe(imgRef.current);

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const webpSrc = getWebPPath(imageSrc);

  return (
    <picture ref={imgRef}>
      {imageSrc !== placeholder && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={imageSrc}
        alt={alt}
        className={`${className} ${isLoaded ? 'loaded' : 'loading'}`}
        onLoad={handleLoad}
        loading="lazy"
      />
    </picture>
  );
};

LazyImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  placeholder: PropTypes.string,
};

LazyImage.defaultProps = {
  className: '',
  placeholder: '/placeholder.png',
};

export default LazyImage;
