const express = require('express');
const { body, validationResult } = require('express-validator');
const Notification = require('../models/Notification');
const { protect, requireOwnership, requireAdmin } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get user's notifications
// @route   GET /api/notifications
// @access  Private
router.get('/', protect, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { user: req.user._id };
  
  if (req.query.status) filter.status = req.query.status;
  if (req.query.type) filter.type = req.query.type;
  if (req.query.priority) filter.priority = req.query.priority;
  if (req.query.category) filter.category = req.query.category;

  const [notifications, total] = await Promise.all([
    Notification.find(filter)
      .sort({ priority: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Notification.countDocuments(filter)
  ]);

  return paginatedResponse(res, notifications, page, limit, total, 'Notifications retrieved successfully');
}));

// @desc    Get notification by ID
// @route   GET /api/notifications/:id
// @access  Private
router.get('/:id', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  return successResponse(res, { notification }, 'Notification retrieved successfully');
}));

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private (Owner)
router.put('/:id/read', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  await notification.markAsRead();

  return successResponse(res, { notification }, 'Notification marked as read successfully');
}));

// @desc    Mark notification as unread
// @route   PUT /api/notifications/:id/unread
// @access  Private (Owner)
router.put('/:id/unread', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  await notification.markAsUnread();

  return successResponse(res, { notification }, 'Notification marked as unread successfully');
}));

// @desc    Archive notification
// @route   PUT /api/notifications/:id/archive
// @access  Private (Owner)
router.put('/:id/archive', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  await notification.archive();

  return successResponse(res, { notification }, 'Notification archived successfully');
}));

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
router.put('/read-all', protect, asyncHandler(async (req, res) => {
  await Notification.markAllAsRead(req.user._id);

  return successResponse(res, null, 'All notifications marked as read successfully');
}));

// @desc    Get unread notifications count
// @route   GET /api/notifications/unread/count
// @access  Private
router.get('/unread/count', protect, asyncHandler(async (req, res) => {
  const count = await Notification.countDocuments({ 
    user: req.user._id, 
    status: 'unread' 
  });

  return successResponse(res, { count }, 'Unread notifications count retrieved successfully');
}));

// @desc    Get urgent notifications
// @route   GET /api/notifications/urgent
// @access  Private
router.get('/urgent', protect, asyncHandler(async (req, res) => {
  const notifications = await Notification.findUrgentByUser(req.user._id);

  return successResponse(res, { notifications }, 'Urgent notifications retrieved successfully');
}));

// @desc    Get notifications by type
// @route   GET /api/notifications/type/:type
// @access  Private
router.get('/type/:type', protect, asyncHandler(async (req, res) => {
  const { type } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [notifications, total] = await Promise.all([
    Notification.findByType(req.user._id, type, limit),
    Notification.countDocuments({ user: req.user._id, type })
  ]);

  return paginatedResponse(res, notifications, page, limit, total, `${type} notifications retrieved successfully`);
}));

// @desc    Get notification statistics
// @route   GET /api/notifications/stats
// @access  Private
router.get('/stats', protect, asyncHandler(async (req, res) => {
  const stats = await Notification.getNotificationStats(req.user._id);

  return successResponse(res, { stats }, 'Notification statistics retrieved successfully');
}));

// @desc    Create notification (admin/system use)
// @route   POST /api/notifications
// @access  Private/Admin
router.post('/', protect, requireAdmin, [
  body('user')
    .isMongoId()
    .withMessage('User ID must be a valid MongoDB ID'),
  body('type')
    .isIn([
      'article_submitted',
      'article_approved',
      'article_rejected',
      'annotation_added',
      'annotation_voted',
      'fact_check_completed',
      'source_verified',
      'reputation_changed',
      'subscription_match',
      'admin_action',
      'system_alert',
      'other'
    ])
    .withMessage('Please provide a valid notification type'),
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
  body('data')
    .optional()
    .isObject()
    .withMessage('Data must be an object'),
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

  const { user, type, title, message, priority, category, data, tags } = req.body;

  // Create notification
  const notification = await Notification.createNotification(
    user,
    type,
    title,
    message,
    {
      priority: priority || 'normal',
      data: data || {},
      tags: tags || [],
      category: category || 'other'
    }
  );

  return successResponse(res, { notification }, 'Notification created successfully', 201);
}));

// @desc    Update notification
// @route   PUT /api/notifications/:id
// @access  Private (Owner or Admin)
router.put('/:id', protect, requireOwnership('Notification'), [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('message')
    .optional()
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
  body('data')
    .optional()
    .isObject()
    .withMessage('Data must be an object'),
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

  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  const updateData = {};
  if (req.body.title) updateData.title = req.body.title;
  if (req.body.message) updateData.message = req.body.message;
  if (req.body.priority) updateData.priority = req.body.priority;
  if (req.body.category) updateData.category = req.body.category;
  if (req.body.data) updateData.data = { ...notification.data, ...req.body.data };
  if (req.body.tags) updateData.tags = req.body.tags;

  const updatedNotification = await Notification.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  return successResponse(res, { notification: updatedNotification }, 'Notification updated successfully');
}));

// @desc    Delete notification
// @route   DELETE /api/notifications/:id
// @access  Private (Owner or Admin)
router.delete('/:id', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  await Notification.findByIdAndDelete(req.params.id);

  return successResponse(res, null, 'Notification deleted successfully');
}));

// @desc    Bulk mark notifications as read
// @route   PUT /api/notifications/bulk/read
// @access  Private
router.put('/bulk/read', protect, [
  body('notificationIds')
    .isArray({ min: 1 })
    .withMessage('Notification IDs must be a non-empty array'),
  body('notificationIds.*')
    .isMongoId()
    .withMessage('Each notification ID must be a valid MongoDB ID')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { notificationIds } = req.body;

  // Verify user owns all notifications
  const userNotifications = await Notification.find({
    _id: { $in: notificationIds },
    user: req.user._id
  });

  if (userNotifications.length !== notificationIds.length) {
    return errorResponse(res, 'Some notifications not found or access denied', 400);
  }

  // Mark all notifications as read
  const updatePromises = userNotifications.map(notification => 
    notification.markAsRead()
  );

  await Promise.all(updatePromises);

  return successResponse(res, null, 'Notifications marked as read successfully');
}));

// @desc    Bulk archive notifications
// @route   PUT /api/notifications/bulk/archive
// @access  Private
router.put('/bulk/archive', protect, [
  body('notificationIds')
    .isArray({ min: 1 })
    .withMessage('Notification IDs must be a non-empty array'),
  body('notificationIds.*')
    .isMongoId()
    .withMessage('Each notification ID must be a valid MongoDB ID')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { notificationIds } = req.body;

  // Verify user owns all notifications
  const userNotifications = await Notification.find({
    _id: { $in: notificationIds },
    user: req.user._id
  });

  if (userNotifications.length !== notificationIds.length) {
    return errorResponse(res, 'Some notifications not found or access denied', 400);
  }

  // Archive all notifications
  const updatePromises = userNotifications.map(notification => 
    notification.archive()
  );

  await Promise.all(updatePromises);

  return successResponse(res, null, 'Notifications archived successfully');
}));

// @desc    Get notification preferences
// @route   GET /api/notifications/preferences
// @access  Private
router.get('/preferences', protect, asyncHandler(async (req, res) => {
  // This would typically come from user preferences
  // For now, return default preferences
  const preferences = {
    emailNotifications: req.user.preferences?.emailNotifications || true,
    pushNotifications: req.user.preferences?.pushNotifications || true,
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '08:00',
      timezone: 'UTC'
    }
  };

  return successResponse(res, { preferences }, 'Notification preferences retrieved successfully');
}));

// @desc    Update notification preferences
// @route   PUT /api/notifications/preferences
// @access  Private
router.put('/preferences', protect, [
  body('emailNotifications')
    .optional()
    .isBoolean()
    .withMessage('Email notifications must be a boolean'),
  body('pushNotifications')
    .optional()
    .isBoolean()
    .withMessage('Push notifications must be a boolean'),
  body('quietHours.enabled')
    .optional()
    .isBoolean()
    .withMessage('Quiet hours enabled must be a boolean'),
  body('quietHours.start')
    .optional()
    .matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Start time must be in HH:MM format'),
  body('quietHours.end')
    .optional()
    .matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('End time must be in HH:MM format'),
  body('quietHours.timezone')
    .optional()
    .isString()
    .withMessage('Timezone must be a string')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { emailNotifications, pushNotifications, quietHours } = req.body;

  // Update user preferences
  const updateData = {};
  if (emailNotifications !== undefined) updateData['preferences.emailNotifications'] = emailNotifications;
  if (pushNotifications !== undefined) updateData['preferences.pushNotifications'] = pushNotifications;
  if (quietHours) updateData['preferences.quietHours'] = quietHours;

  const User = require('../models/User');
  const user = await User.findByIdAndUpdate(
    req.user._id,
    updateData,
    { new: true, runValidators: true }
  );

  return successResponse(res, { user }, 'Notification preferences updated successfully');
}));

// @desc    Clean expired notifications
// @route   DELETE /api/notifications/cleanup
// @access  Private/Admin
router.delete('/cleanup', protect, requireAdmin, asyncHandler(async (req, res) => {
  const result = await Notification.cleanExpired();

  return successResponse(res, { deletedCount: result.deletedCount }, 'Expired notifications cleaned successfully');
}));

// @desc    Get notification delivery status
// @route   GET /api/notifications/:id/delivery
// @access  Private (Owner)
router.get('/:id/delivery', protect, requireOwnership('Notification'), asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    return errorResponse(res, 'Notification not found', 404);
  }

  const deliveryStatus = {
    email: notification.delivery.email,
    push: notification.delivery.push,
    inApp: notification.delivery.inApp
  };

  return successResponse(res, { deliveryStatus }, 'Notification delivery status retrieved successfully');
}));

module.exports = router;
