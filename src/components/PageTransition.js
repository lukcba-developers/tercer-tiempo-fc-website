import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import './PageTransition.css';

/**
 * PageTransition Component
 * Adds smooth fade transitions between route changes
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content to animate
 */
const PageTransition = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fade-in');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      // Start fade out
      setTransitionStage('fade-out');

      // After fade out completes, update location and fade in
      const timeout = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage('fade-in');
      }, 200); // Match this with CSS transition duration

      return () => clearTimeout(timeout);
    }
  }, [location, displayLocation]);

  return <div className={`page-transition page-transition--${transitionStage}`}>{children}</div>;
};

PageTransition.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PageTransition;
