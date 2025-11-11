const express = require('express');
const { body, validationResult } = require('express-validator');
const Subscription = require('../models/Subscription');
const { protect, requireOwnership } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get user's subscriptions
// @route   GET /api/subscriptions
// @access  Private
router.get('/', protect, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { user: req.user._id };
  
  if (req.query.type) filter.type = req.query.type;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';

  const [subscriptions, total] = await Promise.all([
    Subscription.find(filter)
      .populate('targetId', 'name username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Subscription.countDocuments(filter)
  ]);

  return paginatedResponse(res, subscriptions, page, limit, total, 'Subscriptions retrieved successfully');
}));

// @desc    Get subscription by ID
// @route   GET /api/subscriptions/:id
// @access  Private
router.get('/:id', protect, requireOwnership('Subscription'), asyncHandler(async (req, res) => {
  const subscription = await Subscription.findById(req.params.id)
    .populate('targetId', 'name username');

  if (!subscription) {
    return errorResponse(res, 'Subscription not found', 404);
  }

  return successResponse(res, { subscription }, 'Subscription retrieved successfully');
}));

// @desc    Create new subscription
// @route   POST /api/subscriptions
// @access  Private
router.post('/', protect, [
  body('type')
    .isIn(['category', 'keyword', 'source', 'author', 'tag'])
    .withMessage('Please provide a valid subscription type'),
  body('target')
    .notEmpty()
    .withMessage('Subscription target is required'),
  body('targetId')
    .optional()
    .isMongoId()
    .withMessage('Target ID must be a valid MongoDB ID'),
  body('preferences.emailNotifications')
    .optional()
    .isBoolean()
    .withMessage('Email notifications must be a boolean'),
  body('preferences.pushNotifications')
    .optional()
    .isBoolean()
    .withMessage('Push notifications must be a boolean'),
  body('preferences.frequency')
    .optional()
    .isIn(['immediate', 'hourly', 'daily', 'weekly'])
    .withMessage('Frequency must be immediate, hourly, daily, or weekly'),
  body('filters.minReliabilityScore')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Minimum reliability score must be between 0 and 100'),
  body('filters.maxReliabilityScore')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Maximum reliability score must be between 0 and 100'),
  body('filters.factCheckStatus')
    .optional()
    .isArray()
    .withMessage('Fact check status must be an array'),
  body('filters.factCheckStatus.*')
    .optional()
    .isIn(['true', 'false', 'misleading', 'unverified', 'partially_true'])
    .withMessage('Invalid fact check status value'),
  body('filters.excludeKeywords')
    .optional()
    .isArray()
    .withMessage('Exclude keywords must be an array'),
  body('filters.includeKeywords')
    .optional()
    .isArray()
    .withMessage('Include keywords must be an array')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { 
    type, 
    target, 
    targetId, 
    preferences, 
    filters 
  } = req.body;

  // Check if subscription already exists
  const existingSubscription = await Subscription.findOne({
    user: req.user._id,
    type,
    target
  });

  if (existingSubscription) {
    return errorResponse(res, 'Subscription already exists', 400);
  }

  // Validate targetId for source and author types
  if (['source', 'author'].includes(type) && !targetId) {
    return errorResponse(res, 'Target ID is required for source and author subscriptions', 400);
  }

  // Create subscription
  const subscription = await Subscription.create({
    user: req.user._id,
    type,
    target,
    targetId,
    preferences: preferences || {},
    filters: filters || {}
  });

  const populatedSubscription = await Subscription.findById(subscription._id)
    .populate('targetId', 'name username');

  return successResponse(res, { subscription: populatedSubscription }, 'Subscription created successfully', 201);
}));

// @desc    Update subscription
// @route   PUT /api/subscriptions/:id
// @access  Private (Owner)
router.put('/:id', protect, requireOwnership('Subscription'), [
  body('preferences.emailNotifications')
    .optional()
    .isBoolean()
    .withMessage('Email notifications must be a boolean'),
  body('preferences.pushNotifications')
    .optional()
    .isBoolean()
    .withMessage('Push notifications must be a boolean'),
  body('preferences.frequency')
    .optional()
    .isIn(['immediate', 'hourly', 'daily', 'weekly'])
    .withMessage('Frequency must be immediate, hourly, daily, or weekly'),
  body('filters.minReliabilityScore')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Minimum reliability score must be between 0 and 100'),
  body('filters.maxReliabilityScore')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Maximum reliability score must be between 0 and 100'),
  body('filters.factCheckStatus')
    .optional()
    .isArray()
    .withMessage('Fact check status must be an array'),
  body('filters.excludeKeywords')
    .optional()
    .isArray()
    .withMessage('Exclude keywords must be an array'),
  body('filters.includeKeywords')
    .optional()
    .isArray()
    .withMessage('Include keywords must be an array')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const subscription = await Subscription.findById(req.params.id);
  if (!subscription) {
    return errorResponse(res, 'Subscription not found', 404);
  }

  const updateData = {};
  if (req.body.preferences) {
    updateData.preferences = { ...subscription.preferences, ...req.body.preferences };
  }
  if (req.body.filters) {
    updateData.filters = { ...subscription.filters, ...req.body.filters };
  }

  const updatedSubscription = await Subscription.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  )
  .populate('targetId', 'name username');

  return successResponse(res, { subscription: updatedSubscription }, 'Subscription updated successfully');
}));

// @desc    Delete subscription
// @route   DELETE /api/subscriptions/:id
// @access  Private (Owner)
router.delete('/:id', protect, requireOwnership('Subscription'), asyncHandler(async (req, res) => {
  const subscription = await Subscription.findById(req.params.id);
  if (!subscription) {
    return errorResponse(res, 'Subscription not found', 404);
  }

  await Subscription.findByIdAndDelete(req.params.id);

  return successResponse(res, null, 'Subscription deleted successfully');
}));

// @desc    Toggle subscription active status
// @route   PUT /api/subscriptions/:id/toggle
// @access  Private (Owner)
router.put('/:id/toggle', protect, requireOwnership('Subscription'), asyncHandler(async (req, res) => {
  const subscription = await Subscription.findById(req.params.id);
  if (!subscription) {
    return errorResponse(res, 'Subscription not found', 404);
  }

  await subscription.toggleActive();

  const updatedSubscription = await Subscription.findById(req.params.id)
    .populate('targetId', 'name username');

  const status = updatedSubscription.isActive ? 'activated' : 'deactivated';
  return successResponse(res, { subscription: updatedSubscription }, `Subscription ${status} successfully`);
}));

// @desc    Get subscription statistics
// @route   GET /api/subscriptions/stats
// @access  Private
router.get('/stats', protect, asyncHandler(async (req, res) => {
  const stats = await Subscription.getSubscriptionStats(req.user._id);

  return successResponse(res, { stats }, 'Subscription statistics retrieved successfully');
}));

// @desc    Get active subscriptions for notifications
// @route   GET /api/subscriptions/notifications
// @access  Private
router.get('/notifications', protect, asyncHandler(async (req, res) => {
  const subscriptions = await Subscription.findForNotification();

  return successResponse(res, { subscriptions }, 'Active subscriptions for notifications retrieved successfully');
}));

// @desc    Find matching subscriptions for criteria
// @route   POST /api/subscriptions/match
// @access  Public
router.post('/match', [
  body('category')
    .optional()
    .isString()
    .withMessage('Category must be a string'),
  body('keywords')
    .optional()
    .isArray()
    .withMessage('Keywords must be an array'),
  body('source')
    .optional()
    .isString()
    .withMessage('Source must be a string'),
  body('author')
    .optional()
    .isString()
    .withMessage('Author must be a string'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { category, keywords, source, author, tags } = req.body;

  if (!category && !keywords && !source && !author && !tags) {
    return errorResponse(res, 'At least one criteria must be provided', 400);
  }

  const criteria = {};
  if (category) criteria.category = category;
  if (keywords) criteria.keywords = keywords;
  if (source) criteria.source = source;
  if (author) criteria.author = author;
  if (tags) criteria.tags = tags;

  const subscriptions = await Subscription.findMatchingSubscriptions(criteria);

  return successResponse(res, { subscriptions }, 'Matching subscriptions found successfully');
}));

// @desc    Bulk update subscription preferences
// @route   PUT /api/subscriptions/preferences/bulk
// @access  Private
router.put('/preferences/bulk', protect, [
  body('preferences')
    .isObject()
    .withMessage('Preferences must be an object'),
  body('subscriptionIds')
    .isArray({ min: 1 })
    .withMessage('Subscription IDs must be a non-empty array'),
  body('subscriptionIds.*')
    .isMongoId()
    .withMessage('Each subscription ID must be a valid MongoDB ID')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { preferences, subscriptionIds } = req.body;

  // Verify user owns all subscriptions
  const userSubscriptions = await Subscription.find({
    _id: { $in: subscriptionIds },
    user: req.user._id
  });

  if (userSubscriptions.length !== subscriptionIds.length) {
    return errorResponse(res, 'Some subscriptions not found or access denied', 400);
  }

  // Update all subscriptions
  const updatePromises = userSubscriptions.map(subscription => 
    subscription.updatePreferences(preferences)
  );

  await Promise.all(updatePromises);

  return successResponse(res, null, 'Subscription preferences updated successfully');
}));

// @desc    Get subscription recommendations
// @route   GET /api/subscriptions/recommendations
// @access  Private
router.get('/recommendations', protect, asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;

  // Get user's current subscriptions
  const userSubscriptions = await Subscription.find({ user: req.user._id });

  // Get user's reading history (simplified - would need to implement based on actual data)
  // For now, return some general recommendations
  const recommendations = [
    { type: 'category', target: 'technology', reason: 'Popular category' },
    { type: 'category', target: 'science', reason: 'High-quality content' },
    { type: 'category', target: 'health', reason: 'Well-fact-checked' }
  ];

  // Filter out categories user is already subscribed to
  const subscribedCategories = userSubscriptions
    .filter(sub => sub.type === 'category')
    .map(sub => sub.target);

  const filteredRecommendations = recommendations.filter(rec => 
    !subscribedCategories.includes(rec.target)
  );

  return successResponse(res, { 
    recommendations: filteredRecommendations.slice(0, limit) 
  }, 'Subscription recommendations retrieved successfully');
}));

// @desc    Export subscriptions
// @route   GET /api/subscriptions/export
// @access  Private
router.get('/export', protect, asyncHandler(async (req, res) => {
  const subscriptions = await Subscription.find({ user: req.user._id })
    .populate('targetId', 'name username')
    .sort({ createdAt: -1 });

  const exportData = subscriptions.map(sub => ({
    id: sub._id,
    type: sub.type,
    target: sub.target,
    targetName: sub.targetId?.name || sub.targetId?.username || sub.target,
    isActive: sub.isActive,
    preferences: sub.preferences,
    filters: sub.filters,
    createdAt: sub.createdAt,
    lastChecked: sub.lastChecked
  }));

  // Set headers for CSV download
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="subscriptions.csv"');

  // Convert to CSV format
  const csvHeaders = ['Type', 'Target', 'Target Name', 'Active', 'Email Notifications', 'Push Notifications', 'Frequency', 'Created'];
  const csvRows = exportData.map(sub => [
    sub.type,
    sub.target,
    sub.targetName,
    sub.isActive ? 'Yes' : 'No',
    sub.preferences.emailNotifications ? 'Yes' : 'No',
    sub.preferences.pushNotifications ? 'Yes' : 'No',
    sub.preferences.frequency || 'daily',
    sub.createdAt.toISOString().split('T')[0]
  ]);

  const csvContent = [csvHeaders, ...csvRows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  res.send(csvContent);
}));

module.exports = router;
