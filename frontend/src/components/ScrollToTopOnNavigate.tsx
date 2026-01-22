import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTopOnNavigate component
 * Automatically scrolls to the top of the page whenever the route changes
 */
export const ScrollToTopOnNavigate: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top immediately when route changes
    window.scrollTo(0, 0);
  }, [pathname]); // Trigger whenever the pathname changes

  return null; // This component doesn't render anything
};

