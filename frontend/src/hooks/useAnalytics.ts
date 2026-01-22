import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, trackTimeOnPage } from '../utils/analytics';

/**
 * Hook to track page views and time on page
 */
export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page view
    trackPageView(location.pathname);

    // Track time on page
    const startTime = Date.now();

    return () => {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      if (timeSpent > 0) {
        trackTimeOnPage(location.pathname, timeSpent);
      }
    };
  }, [location.pathname]);
};

