import { Request, Response } from 'express';
import Analytics from '../models/Analytics';
import { AuthRequest } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

/**
 * Track analytics event
 */
export const trackEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      eventType,
      eventName,
      path,
      properties,
      sessionId,
    } = req.body;

    // Get or create session ID
    const session = sessionId || uuidv4();

    // Create analytics record
    await Analytics.create({
      eventType: eventType || 'event',
      eventName,
      userId: (req as AuthRequest).user?.userId,
      sessionId: session,
      path: path || req.path,
      referrer: req.get('referer'),
      userAgent: req.get('user-agent'),
      ipAddress: req.ip || req.socket.remoteAddress,
      properties: properties || {},
      timestamp: new Date(),
    });

    res.status(200).json({
      message: 'Event tracked successfully',
      data: { sessionId: session },
    });
  } catch (error) {
    console.error('Analytics tracking error:', error);
    // Don't fail the request if analytics fails
    res.status(200).json({
      message: 'Event tracking attempted',
    });
  }
};

/**
 * Track drop-off point
 */
export const trackDropOff = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      step,
      serviceId,
      path,
      sessionId,
    } = req.body;

    await Analytics.create({
      eventType: 'drop_off',
      eventName: 'user_drop_off',
      userId: (req as AuthRequest).user?.userId,
      sessionId: sessionId || uuidv4(),
      path: path || req.path,
      referrer: req.get('referer'),
      userAgent: req.get('user-agent'),
      ipAddress: req.ip || req.socket.remoteAddress,
      properties: {
        step,
        serviceId,
      },
      timestamp: new Date(),
    });

    res.status(200).json({
      message: 'Drop-off tracked successfully',
    });
  } catch (error) {
    console.error('Drop-off tracking error:', error);
    res.status(200).json({
      message: 'Drop-off tracking attempted',
    });
  }
};

/**
 * Get analytics dashboard data
 */
export const getAnalyticsDashboard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'Admin access required',
        },
      });
      return;
    }

    const { startDate, endDate } = req.query;

    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.timestamp = {};
      if (startDate) {
        dateFilter.timestamp.$gte = new Date(startDate as string);
      }
      if (endDate) {
        dateFilter.timestamp.$lte = new Date(endDate as string);
      }
    }

    // Get statistics
    const [
      totalEvents,
      pageViews,
      dropOffs,
      conversions,
      topPages,
      topEvents,
      userJourney,
    ] = await Promise.all([
      // Total events
      Analytics.countDocuments(dateFilter),
      
      // Page views
      Analytics.countDocuments({
        ...dateFilter,
        eventType: 'page_view',
      }),
      
      // Drop-offs
      Analytics.countDocuments({
        ...dateFilter,
        eventType: 'drop_off',
      }),
      
      // Conversions (application submissions)
      Analytics.countDocuments({
        ...dateFilter,
        eventName: 'application_submit',
      }),
      
      // Top pages
      Analytics.aggregate([
        { $match: { ...dateFilter, eventType: 'page_view' } },
        { $group: { _id: '$path', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      
      // Top events
      Analytics.aggregate([
        { $match: { ...dateFilter, eventType: 'event' } },
        { $group: { _id: '$eventName', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      
      // User journey (funnel)
      Analytics.aggregate([
        { $match: { ...dateFilter } },
        {
          $group: {
            _id: '$sessionId',
            events: { $push: { event: '$eventName', path: '$path', timestamp: '$timestamp' } },
          },
        },
        { $limit: 100 },
      ]),
    ]);

    res.json({
      message: 'Analytics dashboard data retrieved',
      data: {
        summary: {
          totalEvents,
          pageViews,
          dropOffs,
          conversions,
          conversionRate: pageViews > 0 ? ((conversions / pageViews) * 100).toFixed(2) : 0,
        },
        topPages,
        topEvents,
        userJourney: userJourney.slice(0, 20), // Limit to 20 sessions
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'ANALYTICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve analytics',
      },
    });
  }
};

/**
 * Get drop-off analysis
 */
export const getDropOffAnalysis = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'Admin access required',
        },
      });
      return;
    }

    const dropOffPoints = await Analytics.aggregate([
      {
        $match: {
          eventType: 'drop_off',
        },
      },
      {
        $group: {
          _id: '$properties.step',
          count: { $sum: 1 },
          services: { $addToSet: '$properties.serviceId' },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json({
      message: 'Drop-off analysis retrieved',
      data: {
        dropOffPoints,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'ANALYTICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve drop-off analysis',
      },
    });
  }
};

