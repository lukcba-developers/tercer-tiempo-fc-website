import React from 'react';
import PropTypes from 'prop-types';
import './Badge.css';

/**
 * Badge component for labels and status indicators
 */
const BadgeComponent = ({ children, variant = 'default', size = 'md', className = '' }) => {
  const classes = ['badge', `badge-${variant}`, `badge-${size}`, className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
};

BadgeComponent.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    'default',
    'captain',
    'coach',
    'starter',
    'substitute',
    'primary',
    'secondary',
    'gold',
    'success',
    'warning',
    'error',
  ]),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

BadgeComponent.defaultProps = {
  variant: 'default',
  size: 'md',
  className: '',
};

// Memoize to prevent unnecessary re-renders
export const Badge = React.memo(BadgeComponent);

export default Badge;
