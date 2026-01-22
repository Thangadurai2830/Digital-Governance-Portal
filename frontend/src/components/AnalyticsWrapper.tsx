import { useEffect } from 'react';
import { initAnalytics } from '../utils/analytics';
import { useAnalytics } from '../hooks/useAnalytics';

/**
 * Wrapper component to initialize analytics
 */
export const AnalyticsWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Initialize Google Analytics
    const trackingId = process.env.REACT_APP_GA_TRACKING_ID;
    if (trackingId) {
      initAnalytics(trackingId);
    }
  }, []);

  // Track page views
  useAnalytics();

  return <>{children}</>;
};

