/**
 * Google Analytics and custom analytics tracking
 */

// Google Analytics configuration
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Initialize Google Analytics
export const initAnalytics = (trackingId: string) => {
  if (!trackingId) {
    console.warn('Google Analytics tracking ID not provided');
    return;
  }

  // Create script tag
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
  document.head.appendChild(script1);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: any[]) {
    window.dataLayer.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', trackingId, {
    page_path: window.location.pathname,
  });
};

// Track page views
export const trackPageView = (path: string, title?: string) => {
  if (window.gtag) {
    window.gtag('config', process.env.REACT_APP_GA_TRACKING_ID || '', {
      page_path: path,
      page_title: title || document.title,
    });
  }
};

// Track events
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track user journey events
export const analytics = {
  // Registration tracking
  trackRegistrationStart: () => {
    trackEvent('registration_start', 'User', 'Registration');
  },

  trackRegistrationComplete: (method: string) => {
    trackEvent('registration_complete', 'User', method);
  },

  trackRegistrationAbandon: (step: string) => {
    trackEvent('registration_abandon', 'User', step);
  },

  // Login tracking
  trackLogin: (method: string) => {
    trackEvent('login', 'Authentication', method);
  },

  trackLoginFailure: (reason: string) => {
    trackEvent('login_failure', 'Authentication', reason);
  },

  // Service browsing
  trackServiceView: (serviceId: string, serviceName: string) => {
    trackEvent('service_view', 'Services', serviceName, undefined);
    if (window.gtag) {
      window.gtag('event', 'view_item', {
        items: [
          {
            item_id: serviceId,
            item_name: serviceName,
            item_category: 'Government Service',
          },
        ],
      });
    }
  },

  trackServiceSearch: (query: string, resultsCount: number) => {
    trackEvent('service_search', 'Services', query, resultsCount);
  },

  trackServiceFilter: (filterType: string, filterValue: string) => {
    trackEvent('service_filter', 'Services', `${filterType}:${filterValue}`);
  },

  // Application flow tracking
  trackApplicationStart: (serviceId: string, serviceName: string) => {
    trackEvent('application_start', 'Application', serviceName);
    if (window.gtag) {
      window.gtag('event', 'begin_checkout', {
        items: [
          {
            item_id: serviceId,
            item_name: serviceName,
          },
        ],
      });
    }
  },

  trackApplicationStep: (step: string, serviceId: string) => {
    trackEvent('application_step', 'Application', step);
  },

  trackApplicationAbandon: (step: string, serviceId: string) => {
    trackEvent('application_abandon', 'Application', step);
  },

  trackApplicationSave: (serviceId: string) => {
    trackEvent('application_save', 'Application', 'Draft Saved');
  },

  trackApplicationSubmit: (applicationId: string, serviceId: string, serviceName: string) => {
    trackEvent('application_submit', 'Application', serviceName);
    if (window.gtag) {
      window.gtag('event', 'purchase', {
        transaction_id: applicationId,
        value: 0, // Will be updated with actual fee
        currency: 'INR',
        items: [
          {
            item_id: serviceId,
            item_name: serviceName,
          },
        ],
      });
    }
  },

  // Document upload tracking
  trackDocumentUpload: (documentType: string, fileSize: number) => {
    trackEvent('document_upload', 'Documents', documentType, fileSize);
  },

  trackDocumentUploadError: (error: string) => {
    trackEvent('document_upload_error', 'Documents', error);
  },

  // Payment tracking
  trackPaymentStart: (applicationId: string, amount: number, method: string) => {
    trackEvent('payment_start', 'Payment', method, amount);
    if (window.gtag) {
      window.gtag('event', 'add_payment_info', {
        value: amount,
        currency: 'INR',
        payment_type: method,
      });
    }
  },

  trackPaymentComplete: (applicationId: string, amount: number, method: string) => {
    trackEvent('payment_complete', 'Payment', method, amount);
    if (window.gtag) {
      window.gtag('event', 'purchase', {
        transaction_id: applicationId,
        value: amount,
        currency: 'INR',
        payment_type: method,
      });
    }
  },

  trackPaymentFailure: (applicationId: string, reason: string) => {
    trackEvent('payment_failure', 'Payment', reason);
  },

  // Application tracking
  trackApplicationStatusView: (applicationId: string, status: string) => {
    trackEvent('application_status_view', 'Application', status);
  },

  // Time tracking
  trackTimeToComplete: (serviceId: string, timeInSeconds: number) => {
    trackEvent('time_to_complete', 'Application', serviceId, timeInSeconds);
  },

  // Error tracking
  trackError: (error: string, location: string) => {
    trackEvent('error', 'System', `${location}:${error}`);
  },

  // User engagement
  trackChatbotInteraction: (query: string) => {
    trackEvent('chatbot_interaction', 'Engagement', query);
  },

  trackFeedbackSubmit: (rating: number, feedback: string) => {
    trackEvent('feedback_submit', 'Engagement', feedback, rating);
  },
};

// Track drop-off points
export const trackDropOff = (step: string, serviceId?: string) => {
  trackEvent('drop_off', 'User Journey', step);
  
  // Send to backend for analysis
  if (process.env.REACT_APP_API_URL) {
    fetch(`${process.env.REACT_APP_API_URL}/api/v1/analytics/dropoff`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        step,
        serviceId,
        timestamp: new Date().toISOString(),
        path: window.location.pathname,
      }),
    }).catch((err) => console.error('Analytics error:', err));
  }
};

// Track time spent on page
export const trackTimeOnPage = (page: string, timeInSeconds: number) => {
  trackEvent('time_on_page', 'Engagement', page, timeInSeconds);
};

// Track form field interactions
export const trackFormFieldInteraction = (formName: string, fieldName: string, action: string) => {
  trackEvent('form_field_interaction', 'Forms', `${formName}:${fieldName}`, undefined);
};

export default analytics;

