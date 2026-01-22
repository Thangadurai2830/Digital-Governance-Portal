"use strict";
/**
 * Scheduler for automated tasks
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeSchedulers = exports.scheduleSLACheck = void 0;
const node_cron_1 = __importDefault(require("node-cron"));
const workflowEngine_1 = require("../services/workflowEngine");
/**
 * Schedule SLA check (runs every hour at minute 0)
 */
const scheduleSLACheck = () => {
    // Run every hour at minute 0
    node_cron_1.default.schedule('0 * * * *', async () => {
        try {
            console.log('Running scheduled SLA check...');
            await workflowEngine_1.workflowEngine.checkSLAAndEscalate();
            console.log('SLA check completed');
        }
        catch (error) {
            console.error('Scheduled SLA check error:', error);
        }
    });
    console.log('✅ SLA check scheduler started (runs every hour)');
};
exports.scheduleSLACheck = scheduleSLACheck;
/**
 * Initialize all scheduled tasks
 */
const initializeSchedulers = () => {
    (0, exports.scheduleSLACheck)();
    console.log('✅ All schedulers initialized');
};
exports.initializeSchedulers = initializeSchedulers;
//# sourceMappingURL=scheduler.js.map