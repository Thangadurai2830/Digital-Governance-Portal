/**
 * Scheduler for automated tasks
 */

import cron from 'node-cron';
import { workflowEngine } from '../services/workflowEngine';

/**
 * Schedule SLA check (runs every hour at minute 0)
 */
export const scheduleSLACheck = () => {
  // Run every hour at minute 0
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('Running scheduled SLA check...');
      await workflowEngine.checkSLAAndEscalate();
      console.log('SLA check completed');
    } catch (error) {
      console.error('Scheduled SLA check error:', error);
    }
  });

  console.log('✅ SLA check scheduler started (runs every hour)');
};

/**
 * Initialize all scheduled tasks
 */
export const initializeSchedulers = () => {
  scheduleSLACheck();
  console.log('✅ All schedulers initialized');
};

