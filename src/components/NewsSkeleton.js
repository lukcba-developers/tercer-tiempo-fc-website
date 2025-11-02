import React from 'react';
import PropTypes from 'prop-types';
import './NewsSkeleton.css';

/**
 * Skeleton loader para posts de Instagram mientras cargan
 * Mejora la UX mostrando placeholders animados
 */
const NewsSkeleton = ({ count = 3 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <article key={`skeleton-${index}`} className="news-card skeleton-card">
          {/* Skeleton Image */}
          <div className="skeleton-image">
            <div className="skeleton-shimmer"></div>
          </div>

          {/* Skeleton Content */}
          <div className="news-content">
            {/* Skeleton Title */}
            <div className="skeleton-title">
              <div className="skeleton-shimmer"></div>
            </div>

            {/* Skeleton Excerpt (2 lines) */}
            <div className="skeleton-excerpt">
              <div className="skeleton-line">
                <div className="skeleton-shimmer"></div>
              </div>
              <div className="skeleton-line skeleton-line-short">
                <div className="skeleton-shimmer"></div>
              </div>
            </div>

            {/* Skeleton Meta */}
            <div className="skeleton-meta">
              <div className="skeleton-date">
                <div className="skeleton-shimmer"></div>
              </div>
              <div className="skeleton-link">
                <div className="skeleton-shimmer"></div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </>
  );
};

NewsSkeleton.propTypes = {
  count: PropTypes.number,
};

export default NewsSkeleton;
