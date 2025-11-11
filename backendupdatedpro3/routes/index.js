const express = require('express');
const authRoutes = require('./auth');
const articlesRoutes = require('./articles');
const annotationsRoutes = require('./annotations');
const votesRoutes = require('./votes');
const sourcesRoutes = require('./sources');
const subscriptionsRoutes = require('./subscriptions');
const notificationsRoutes = require('./notifications');
const adminRoutes = require('./admin');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'News Aggregator API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API version prefix
const API_VERSION = '/v1';

// Mount routes
router.use(`${API_VERSION}/auth`, authRoutes);
router.use(`${API_VERSION}/articles`, articlesRoutes);
router.use(`${API_VERSION}/annotations`, annotationsRoutes);
router.use(`${API_VERSION}/votes`, votesRoutes);
router.use(`${API_VERSION}/sources`, sourcesRoutes);
router.use(`${API_VERSION}/subscriptions`, subscriptionsRoutes);
router.use(`${API_VERSION}/notifications`, notificationsRoutes);
router.use(`${API_VERSION}/admin`, adminRoutes);

// API documentation endpoint
router.get(`${API_VERSION}/docs`, (req, res) => {
  res.json({
    message: 'News Aggregator API Documentation',
    version: '1.0.0',
    endpoints: {
      auth: {
        description: 'Authentication and user management',
        base: `${API_VERSION}/auth`,
        routes: [
          'POST /register - User registration',
          'POST /login - User login',
          'POST /logout - User logout',
          'GET /me - Get current user profile',
          'PUT /me - Update user profile',
          'PUT /password - Change password',
          'POST /refresh - Refresh JWT token'
        ]
      },
      articles: {
        description: 'Article management and operations',
        base: `${API_VERSION}/articles`,
        routes: [
          'GET / - Get all articles (with filtering, sorting, pagination)',
          'POST / - Submit new article',
          'GET /:id - Get article by ID',
          'PUT /:id - Update article',
          'DELETE /:id - Delete article',
          'POST /:id/vote - Vote on article',
          'POST /:id/flag - Flag article',
          'GET /trending - Get trending articles',
          'GET /category/:category - Get articles by category'
        ]
      },
      annotations: {
        description: 'Fact-checking annotations',
        base: `${API_VERSION}/annotations`,
        routes: [
          'GET /article/:articleId - Get annotations for article',
          'POST / - Create new annotation',
          'GET /:id - Get annotation by ID',
          'PUT /:id - Update annotation',
          'DELETE /:id - Delete annotation',
          'POST /:id/vote - Vote on annotation credibility',
          'POST /:id/flag - Flag annotation',
          'GET /credibility/:score - Get annotations by credibility score'
        ]
      },
      votes: {
        description: 'Voting system and analytics',
        base: `${API_VERSION}/votes`,
        routes: [
          'GET /history - Get user voting history',
          'GET /target/:targetId/:targetType - Get votes for target',
          'GET /stats/:targetId/:targetType - Get vote statistics',
          'GET /check/:targetId/:targetType/:voteType - Check if user voted',
          'GET /trending/:targetType - Get trending votes',
          'GET /analytics - Get voting analytics (admin only)'
        ]
      },
      sources: {
        description: 'News source management',
        base: `${API_VERSION}/sources`,
        routes: [
          'GET / - Get all sources (with filtering, sorting, pagination)',
          'POST / - Create new source (admin only)',
          'GET /:id - Get source by ID',
          'PUT /:id - Update source (admin only)',
          'DELETE /:id - Delete source (admin only)',
          'PUT /:id/reliability - Update reliability factors',
          'PUT /:id/verify - Verify source (admin only)',
          'POST /:id/flag - Flag source',
          'GET /reliability/:score - Get sources by reliability score',
          'GET /category/:category - Get sources by category',
          'GET /verified - Get verified sources',
          'GET /trending - Get trending sources'
        ]
      },
      subscriptions: {
        description: 'User subscriptions and preferences',
        base: `${API_VERSION}/subscriptions`,
        routes: [
          'GET / - Get user subscriptions',
          'POST / - Create new subscription',
          'GET /:id - Get subscription by ID',
          'PUT /:id - Update subscription',
          'DELETE /:id - Delete subscription',
          'PUT /:id/toggle - Toggle subscription active status',
          'GET /stats - Get subscription statistics',
          'GET /notifications - Find subscriptions for notifications',
          'GET /recommendations - Get subscription recommendations'
        ]
      },
      notifications: {
        description: 'User notifications management',
        base: `${API_VERSION}/notifications`,
        routes: [
          'GET / - Get user notifications (with filtering, sorting, pagination)',
          'GET /:id - Get notification by ID',
          'PUT /:id/read - Mark notification as read',
          'PUT /:id/unread - Mark notification as unread',
          'PUT /:id/archive - Archive notification',
          'PUT /read-all - Mark all notifications as read',
          'GET /unread/count - Get unread count',
          'GET /urgent - Get urgent notifications',
          'GET /type/:type - Get notifications by type'
        ]
      },
      admin: {
        description: 'Administrative functions and moderation',
        base: `${API_VERSION}/admin`,
        routes: [
          'GET /dashboard - Get admin dashboard statistics',
          'GET /users - Get all users with pagination and filtering',
          'GET /users/:id - Get user details by ID',
          'PUT /users/:id/role - Update user role',
          'PUT /users/:id/status - Toggle user active status',
          'DELETE /users/:id - Delete user',
          'GET /moderation - Get moderation queue',
          'PUT /articles/:id/approve - Approve article',
          'PUT /articles/:id/reject - Reject article',
          'PUT /annotations/:id/approve - Approve annotation',
          'PUT /annotations/:id/reject - Reject annotation',
          'PUT /sources/:id/verify - Verify source',
          'GET /analytics - Get system analytics',
          'GET /users/:id/activity - Get user activity logs',
          'POST /notifications/system - Send system notification',
          'GET /health - Get system health status'
        ]
      }
    },
    authentication: {
      type: 'JWT Bearer Token',
      header: 'Authorization: Bearer <token>',
      note: 'Most endpoints require authentication. Admin endpoints require admin role.'
    },
    rate_limiting: {
      window: '15 minutes',
      max_requests: '100 requests per window',
      note: 'Rate limits apply to all authenticated endpoints.'
    },
    pagination: {
      default_limit: '20 items per page',
      max_limit: '100 items per page',
      query_params: '?page=<number>&limit=<number>'
    },
    filtering: {
      articles: '?category=<category>&status=<status>&author=<userId>',
      sources: '?category=<category>&verified=<boolean>&reliability=<score>',
      users: '?role=<role>&isActive=<boolean>&search=<searchTerm>'
    },
    sorting: {
      articles: '?sort=recent|popular|trending',
      sources: '?sort=reliability|recent|name',
      users: '?sort=reputation|recent|articles'
    }
  });
});

// 404 handler for undefined routes
router.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      `${API_VERSION}/auth`,
      `${API_VERSION}/articles`,
      `${API_VERSION}/annotations`,
      `${API_VERSION}/votes`,
      `${API_VERSION}/sources`,
      `${API_VERSION}/subscriptions`,
      `${API_VERSION}/notifications`,
      `${API_VERSION}/admin`
    ]
  });
});

module.exports = router;
