import * as Sentry from '@sentry/node';
import { Express, Request, Response, NextFunction } from 'express';

/**
 * Initialize Sentry for error tracking
 */
export const initSentry = (_app: Express): void => {
  const dsn = process.env.SENTRY_DSN;

  if (!dsn) {
    console.warn('⚠️  Sentry DSN not configured. Error tracking disabled.');
    return;
  }

  Sentry.init({
    dsn,
    environment: process.env.NODE_ENV || 'development',
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    integrations: [
      Sentry.httpIntegration(),
      Sentry.mongooseIntegration(),
    ],
    beforeSend(event) {
      // Filter out sensitive data
      if (event.request) {
        if (event.request.headers) {
          delete event.request.headers.Authorization;
        }
        if (event.request.cookies) {
          delete event.request.cookies;
        }
      }
      return event;
    },
  });

  console.log('✅ Sentry initialized');
};

/**
 * Error handler must be before other error handlers
 */
export const sentryErrorHandler = (err: Error, _req: Request, _res: Response, next: NextFunction) => {
  // Log error to Sentry if configured
  if (process.env.SENTRY_DSN) {
    Sentry.captureException(err);
  }
  next(err);
};

