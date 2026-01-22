"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackAbandonment = void 0;
const metricsService_1 = require("../services/metricsService");
/**
 * Middleware to track application abandonment
 */
const trackAbandonment = (req, res, next) => {
    // Track if user leaves application form without submitting
    const originalEnd = res.end.bind(res);
    res.end = function (chunk, encoding) {
        // If this is an application form page and user navigates away
        if (req.path.includes('/apply/') && res.statusCode === 200) {
            // This would be tracked on frontend, but we can track here too
            const serviceId = req.params.serviceId;
            if (serviceId) {
                metricsService_1.MetricsService.trackApplicationAbandonment('form_fill', serviceId).catch(console.error);
            }
        }
        return originalEnd(chunk, encoding);
    };
    next();
};
exports.trackAbandonment = trackAbandonment;
//# sourceMappingURL=metricsMiddleware.js.map