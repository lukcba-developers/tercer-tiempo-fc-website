import React from 'react';
import PropTypes from 'prop-types';
import './Badge.css';

/**
 * Badge component for labels and status indicators
 */
export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const classes = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

Badge.propTypes = {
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

Badge.defaultProps = {
  variant: 'default',
  size: 'md',
  className: '',
};

export default Badge;
