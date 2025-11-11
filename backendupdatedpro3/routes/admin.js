const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Article = require('../models/Article');
const Annotation = require('../models/Annotation');
const Source = require('../models/Source');
const Notification = require('../models/Notification');
const { protect, requireAdmin, requireModerator } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// All routes require admin access
router.use(protect, requireAdmin);

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
router.get('/dashboard', asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalArticles,
    totalAnnotations,
    totalSources,
    pendingArticles,
    pendingAnnotations,
    flaggedArticles,
    flaggedAnnotations,
    flaggedSources,
    recentUsers,
    recentArticles
  ] = await Promise.all([
    User.countDocuments(),
    Article.countDocuments(),
    Annotation.countDocuments(),
    Source.countDocuments(),
    Article.countDocuments({ status: 'pending' }),
    Annotation.countDocuments({ status: 'pending' }),
    Article.countDocuments({ 'flags.0': { $exists: true } }),
    Annotation.countDocuments({ 'flags.0': { $exists: true } }),
    Source.countDocuments({ 'flags.0': { $exists: true } }),
    User.find().sort({ createdAt: -1 }).limit(5).select('username email role createdAt'),
    Article.find().sort({ createdAt: -1 }).limit(5).select('title status author createdAt')
  ]);

  const stats = {
    overview: {
      totalUsers,
      totalArticles,
      totalAnnotations,
      totalSources
    },
    moderation: {
      pendingArticles,
      pendingAnnotations,
      flaggedArticles,
      flaggedAnnotations,
      flaggedSources
    },
    recent: {
      users: recentUsers,
      articles: recentArticles
    }
  };

  return successResponse(res, { stats }, 'Admin dashboard statistics retrieved successfully');
}));

// @desc    Get all users with pagination and filtering
// @route   GET /api/admin/users
// @access  Private/Admin
router.get('/users', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.isVerified !== undefined) filter.isVerified = req.query.isVerified === 'true';
  if (req.query.search) {
    filter.$or = [
      { username: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } },
      { 'profile.firstName': { $regex: req.query.search, $options: 'i' } },
      { 'profile.lastName': { $regex: req.query.search, $options: 'i' } }
    ];
  }

  // Build sort
  let sort = {};
  if (req.query.sort === 'reputation') {
    sort = { reputation: -1, createdAt: -1 };
  } else if (req.query.sort === 'articles') {
    sort = { 'statistics.articlesSubmitted': -1, createdAt: -1 };
  } else if (req.query.sort === 'recent') {
    sort = { createdAt: -1 };
  } else {
    sort = { createdAt: -1 };
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .select('-password')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter)
  ]);

  return paginatedResponse(res, users, page, limit, total, 'Users retrieved successfully');
}));

// @desc    Get user details by ID
// @route   GET /api/admin/users/:id
// @access  Private/Admin
router.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .select('-password')
    .populate('statistics');

  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  // Get user's articles and annotations
  const [articles, annotations] = await Promise.all([
    Article.find({ author: user._id }).select('title status createdAt'),
    Annotation.find({ author: user._id }).select('type status createdAt')
  ]);

  const userDetails = {
    user,
    articles,
    annotations
  };

  return successResponse(res, { userDetails }, 'User details retrieved successfully');
}));

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
router.put('/users/:id/role', [
  body('role')
    .isIn(['user', 'moderator', 'admin'])
    .withMessage('Role must be user, moderator, or admin')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { role } = req.body;

  // Prevent admin from changing their own role
  if (req.params.id === req.user._id.toString()) {
    return errorResponse(res, 'Cannot change your own role', 400);
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  return successResponse(res, { user }, 'User role updated successfully');
}));

// @desc    Toggle user active status
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
router.put('/users/:id/status', [
  body('isActive')
    .isBoolean()
    .withMessage('isActive must be a boolean')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { isActive } = req.body;

  // Prevent admin from deactivating themselves
  if (req.params.id === req.user._id.toString()) {
    return errorResponse(res, 'Cannot deactivate your own account', 400);
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  const status = isActive ? 'activated' : 'deactivated';
  return successResponse(res, { user }, `User ${status} successfully`);
}));

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
router.delete('/users/:id', asyncHandler(async (req, res) => {
  // Prevent admin from deleting themselves
  if (req.params.id === req.user._id.toString()) {
    return errorResponse(res, 'Cannot delete your own account', 400);
  }

  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  return successResponse(res, null, 'User deleted successfully');
}));

// @desc    Get moderation queue
// @route   GET /api/admin/moderation
// @access  Private/Admin
router.get('/moderation', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [pendingArticles, pendingAnnotations, flaggedArticles, flaggedAnnotations, flaggedSources] = await Promise.all([
    Article.find({ status: 'pending' })
      .populate('author', 'username reputation')
      .populate('source', 'name domain')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Annotation.find({ status: 'pending' })
      .populate('author', 'username reputation')
      .populate('article', 'title category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Article.find({ 'flags.0': { $exists: true } })
      .populate('author', 'username reputation')
      .populate('source', 'name domain')
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit),
    Annotation.find({ 'flags.0': { $exists: true } })
      .populate('author', 'username reputation')
      .populate('article', 'title category')
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit),
    Source.find({ 'flags.0': { $exists: true } })
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit)
  ]);

  const moderationQueue = {
    pendingArticles,
    pendingAnnotations,
    flaggedArticles,
    flaggedAnnotations,
    flaggedSources
  };

  return successResponse(res, { moderationQueue }, 'Moderation queue retrieved successfully');
}));

// @desc    Approve article
// @route   PUT /api/admin/articles/:id/approve
// @access  Private/Admin
router.put('/articles/:id/approve', [
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { notes } = req.body;
  const articleId = req.params.id;

  const article = await Article.findById(articleId);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  if (article.status !== 'pending') {
    return errorResponse(res, 'Article is not pending approval', 400);
  }

  // Approve article
  await article.approve(req.user._id, notes);

  // Create notification for author
  await Notification.createNotification(
    article.author,
    'article_approved',
    'Article Approved',
    `Your article "${article.title}" has been approved and is now live.`,
    { priority: 'normal', category: 'content' }
  );

  const updatedArticle = await Article.findById(articleId)
    .populate('author', 'username reputation')
    .populate('source', 'name domain');

  return successResponse(res, { article: updatedArticle }, 'Article approved successfully');
}));

// @desc    Reject article
// @route   PUT /api/admin/articles/:id/reject
// @access  Private/Admin
router.put('/articles/:id/reject', [
  body('reason')
    .notEmpty()
    .withMessage('Rejection reason is required'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { reason, notes } = req.body;
  const articleId = req.params.id;

  const article = await Article.findById(articleId);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  if (article.status !== 'pending') {
    return errorResponse(res, 'Article is not pending approval', 400);
  }

  // Reject article
  await article.reject(req.user._id, reason, notes);

  // Create notification for author
  await Notification.createNotification(
    article.author,
    'article_rejected',
    'Article Rejected',
    `Your article "${article.title}" has been rejected. Reason: ${reason}`,
    { priority: 'normal', category: 'content' }
  );

  const updatedArticle = await Article.findById(articleId)
    .populate('author', 'username reputation')
    .populate('source', 'name domain');

  return successResponse(res, { article: updatedArticle }, 'Article rejected successfully');
}));

// @desc    Approve annotation
// @route   PUT /api/admin/annotations/:id/approve
// @access  Private/Admin
router.put('/annotations/:id/approve', [
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { notes } = req.body;
  const annotationId = req.params.id;

  const annotation = await Annotation.findById(annotationId);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  if (annotation.status !== 'pending') {
    return errorResponse(res, 'Annotation is not pending approval', 400);
  }

  // Approve annotation
  await annotation.approve(req.user._id, notes);

  // Create notification for author
  await Notification.createNotification(
    annotation.author,
    'annotation_added',
    'Annotation Approved',
    `Your annotation has been approved and is now visible.`,
    { priority: 'normal', category: 'content' }
  );

  const updatedAnnotation = await Annotation.findById(annotationId)
    .populate('author', 'username reputation')
    .populate('article', 'title category');

  return successResponse(res, { annotation: updatedAnnotation }, 'Annotation approved successfully');
}));

// @desc    Reject annotation
// @route   PUT /api/admin/annotations/:id/reject
// @access  Private/Admin
router.put('/annotations/:id/reject', [
  body('reason')
    .notEmpty()
    .withMessage('Rejection reason is required'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { reason, notes } = req.body;
  const annotationId = req.params.id;

  const annotation = await Annotation.findById(annotationId);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  if (annotation.status !== 'pending') {
    return errorResponse(res, 'Annotation is not pending approval', 400);
  }

  // Reject annotation
  await annotation.reject(req.user._id, reason, notes);

  // Create notification for author
  await Notification.createNotification(
    annotation.author,
    'annotation_voted',
    'Annotation Rejected',
    `Your annotation has been rejected. Reason: ${reason}`,
    { priority: 'normal', category: 'content' }
  );

  const updatedAnnotation = await Annotation.findById(annotationId)
    .populate('author', 'username reputation')
    .populate('article', 'title category');

  return successResponse(res, { annotation: updatedAnnotation }, 'Annotation rejected successfully');
}));

// @desc    Verify source
// @route   PUT /api/admin/sources/:id/verify
// @access  Private/Admin
router.put('/sources/:id/verify', [
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { notes } = req.body;
  const sourceId = req.params.id;

  const source = await Source.findById(sourceId);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  if (source.verification.isVerified) {
    return errorResponse(res, 'Source is already verified', 400);
  }

  // Verify source
  await source.verify(req.user._id, notes);

  const updatedSource = await Source.findById(sourceId);

  return successResponse(res, { source: updatedSource }, 'Source verified successfully');
}));

// @desc    Get system analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
router.get('/analytics', asyncHandler(async (req, res) => {
  const timeRange = req.query.timeRange || '7d';
  let timeFilter = {};

  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const [
    userGrowth,
    articleGrowth,
    annotationGrowth,
    sourceGrowth
  ] = await Promise.all([
    User.aggregate([
      { $match: timeFilter },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]),
    Article.aggregate([
      { $match: timeFilter },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]),
    Annotation.aggregate([
      { $match: timeFilter },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]),
    Source.aggregate([
      { $match: timeFilter },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ])
  ]);

  const analytics = {
    timeRange,
    userGrowth,
    articleGrowth,
    annotationGrowth,
    sourceGrowth
  };

  return successResponse(res, { analytics }, 'System analytics retrieved successfully');
}));

// @desc    Get user activity logs
// @route   GET /api/admin/users/:id/activity
// @access  Private/Admin
router.get('/users/:id/activity', asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Check if user exists
  const user = await User.findById(userId);
  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  const [articles, annotations, votes] = await Promise.all([
    Article.find({ author: userId })
      .select('title status createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Annotation.find({ author: userId })
      .select('type status createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    require('../models/Vote').find({ user: userId })
      .select('targetType voteType createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
  ]);

  const activity = {
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      reputation: user.reputation
    },
    articles,
    annotations,
    votes
  };

  return successResponse(res, { activity }, 'User activity retrieved successfully');
}));

// @desc    Send system notification
// @route   POST /api/admin/notifications/system
// @access  Private/Admin
router.post('/notifications/system', [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('message')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message must be between 1 and 1000 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'normal', 'high', 'urgent'])
    .withMessage('Priority must be low, normal, high, or urgent'),
  body('category')
    .optional()
    .isIn(['content', 'social', 'system', 'security', 'subscription', 'moderation', 'other'])
    .withMessage('Please provide a valid category'),
  body('targetUsers')
    .optional()
    .isIn(['all', 'admins', 'moderators', 'users'])
    .withMessage('Target users must be all, admins, moderators, or users')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { title, message, priority, category, targetUsers } = req.body;

  // Determine target users
  let userFilter = {};
  if (targetUsers === 'admins') {
    userFilter.role = 'admin';
  } else if (targetUsers === 'moderators') {
    userFilter.role = { $in: ['admin', 'moderator'] };
  } else if (targetUsers === 'users') {
    userFilter.role = 'user';
  }

  const users = await User.find(userFilter).select('_id');
  const userIds = users.map(user => user._id);

  // Create notifications for all target users
  const notificationPromises = userIds.map(userId =>
    Notification.createNotification(
      userId,
      'system_alert',
      title,
      message,
      {
        priority: priority || 'normal',
        category: category || 'system',
        data: { type: 'system_notification' }
      }
    )
  );

  await Promise.all(notificationPromises);

  return successResponse(res, { 
    message: `System notification sent to ${userIds.length} users` 
  }, 'System notification sent successfully');
}));

// @desc    Get system health status
// @route   GET /api/admin/health
// @access  Private/Admin
router.get('/health', asyncHandler(async (req, res) => {
  const healthStatus = {
    database: 'healthy',
    server: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.version
  };

  // Check database connection
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      healthStatus.database = 'unhealthy';
    }
  } catch (error) {
    healthStatus.database = 'error';
  }

  return successResponse(res, { healthStatus }, 'System health status retrieved successfully');
}));

module.exports = router;
