import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

/**
 * Card component for content containers
 */
const CardComponent = ({
  children,
  variant = 'default',
  hoverable = false,
  padding = 'md',
  className = '',
  onClick,
}) => {
  const classes = [
    'card',
    `card-${variant}`,
    `card-padding-${padding}`,
    hoverable && 'card-hoverable',
    onClick && 'card-clickable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      onKeyPress={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onClick(e);
              }
            }
          : undefined
      }
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

CardComponent.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'bordered', 'elevated', 'glass']),
  hoverable: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  className: PropTypes.string,
  onClick: PropTypes.func,
};

CardComponent.defaultProps = {
  variant: 'default',
  hoverable: false,
  padding: 'md',
  className: '',
};

// Memoize to prevent unnecessary re-renders
export const Card = React.memo(CardComponent);

export default Card;
