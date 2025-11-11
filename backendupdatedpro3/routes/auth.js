const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect, requireAdmin } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .isIn(['user', 'moderator', 'admin'])
    .withMessage('Role must be user, moderator, or admin'),
  body('inviteCode')
    .optional()
    .trim(),
  body('profile.firstName')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('First name cannot exceed 50 characters'),
  body('profile.lastName')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Last name cannot exceed 50 characters'),
  body('profile.bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio cannot exceed 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { username, email, password, profile, role: requestedRole, inviteCode } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({
    $or: [{ email }, { username }]
  });

  if (existingUser) {
    if (existingUser.email === email) {
      return errorResponse(res, 'Email already registered', 400);
    }
    if (existingUser.username === username) {
      return errorResponse(res, 'Username already taken', 400);
    }
  }

  // Determine role: default 'user'. If elevated role requested, validate invite code(s)
  let finalRole = 'user';
  if (requestedRole && requestedRole !== 'user') {
    const adminCode = process.env.ADMIN_INVITE_CODE;
    const moderatorCode = process.env.MODERATOR_INVITE_CODE;

    if (requestedRole === 'admin') {
      if (!adminCode || inviteCode !== adminCode) {
        return errorResponse(res, 'Invalid or missing invite code for admin role', 403);
      }
      finalRole = 'admin';
    } else if (requestedRole === 'moderator') {
      if (!moderatorCode || inviteCode !== moderatorCode) {
        return errorResponse(res, 'Invalid or missing invite code for moderator role', 403);
      }
      finalRole = 'moderator';
    }
  }

  // Create user
  const user = await User.create({
    username,
    email,
    password,
    role: finalRole,
    profile: profile || {}
  });

  // Generate token
  const token = user.generateAuthToken();

  // Set cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    sameSite: 'strict'
  });

  // Remove password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  return successResponse(res, {
    user: userResponse,
    token
  }, 'User registered successfully', 201);
}));

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
router.post('/login', [
  body('identifier')
    .notEmpty()
    .withMessage('Email or username is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { identifier, password } = req.body;

  // Find user by email or username
  const user = await User.findOne({
    $or: [
      { email: identifier.toLowerCase() },
      { username: identifier }
    ]
  }).select('+password');

  if (!user) {
    return errorResponse(res, 'Invalid credentials', 401);
  }

  // Check if account is locked
  if (user.isLocked()) {
    return errorResponse(res, 'Account is temporarily locked due to too many failed login attempts', 423);
  }

  // Check if account is active
  if (!user.isActive) {
    return errorResponse(res, 'Account is deactivated', 401);
  }

  // Check password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    // Increment login attempts
    await user.incLoginAttempts();
    return errorResponse(res, 'Invalid credentials', 401);
  }

  // Reset login attempts on successful login
  await user.resetLoginAttempts();

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate token
  const token = user.generateAuthToken();

  // Set cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    sameSite: 'strict'
  });

  // Remove password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  return successResponse(res, {
    user: userResponse,
    token
  }, 'Login successful');
}));

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
router.get('/me', protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .select('-password')
    .populate('statistics');

  return successResponse(res, { user }, 'User profile retrieved successfully');
}));

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
router.put('/profile', protect, [
  body('profile.firstName')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('First name cannot exceed 50 characters'),
  body('profile.lastName')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Last name cannot exceed 50 characters'),
  body('profile.bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio cannot exceed 500 characters'),
  body('profile.location')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Location cannot exceed 100 characters'),
  body('profile.website')
    .optional()
    .isURL()
    .withMessage('Please provide a valid website URL'),
  body('preferences.emailNotifications')
    .optional()
    .isBoolean()
    .withMessage('Email notifications must be a boolean'),
  body('preferences.pushNotifications')
    .optional()
    .isBoolean()
    .withMessage('Push notifications must be a boolean'),
  body('preferences.privacy')
    .optional()
    .isIn(['public', 'private', 'friends'])
    .withMessage('Privacy setting must be public, private, or friends')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { profile, preferences } = req.body;
  const updateData = {};

  if (profile) {
    updateData.profile = { ...req.user.profile, ...profile };
  }

  if (preferences) {
    updateData.preferences = { ...req.user.preferences, ...preferences };
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    updateData,
    { new: true, runValidators: true }
  ).select('-password');

  return successResponse(res, { user }, 'Profile updated successfully');
}));

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
router.put('/change-password', protect, [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { currentPassword, newPassword } = req.body;

  // Get user with password
  const user = await User.findById(req.user._id).select('+password');

  // Check current password
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return errorResponse(res, 'Current password is incorrect', 400);
  }

  // Update password
  user.password = newPassword;
  await user.save();

  return successResponse(res, null, 'Password changed successfully');
}));

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
router.post('/logout', protect, (req, res) => {
  // Clear cookie
  res.clearCookie('token');
  
  return successResponse(res, null, 'Logged out successfully');
});

// @desc    Refresh token
// @route   POST /api/auth/refresh
// @access  Private
router.post('/refresh', protect, asyncHandler(async (req, res) => {
  // Generate new token
  const token = req.user.generateAuthToken();

  // Set new cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    sameSite: 'strict'
  });

  return successResponse(res, { token }, 'Token refreshed successfully');
}));

// @desc    Get user by ID (admin only)
// @route   GET /api/auth/user/:id
// @access  Private/Admin
router.get('/user/:id', protect, requireAdmin, asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .select('-password')
    .populate('statistics');

  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  return successResponse(res, { user }, 'User retrieved successfully');
}));

// @desc    Get all users (admin only)
// @route   GET /api/auth/users
// @access  Private/Admin
router.get('/users', protect, requireAdmin, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.search) {
    filter.$or = [
      { username: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter)
  ]);

  const totalPages = Math.ceil(total / limit);

  return successResponse(res, {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  }, 'Users retrieved successfully');
}));

// @desc    Update user role (admin only)
// @route   PUT /api/auth/user/:id/role
// @access  Private/Admin
router.put('/user/:id/role', protect, requireAdmin, [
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

// @desc    Deactivate/Activate user (admin only)
// @route   PUT /api/auth/user/:id/status
// @access  Private/Admin
router.put('/user/:id/status', protect, requireAdmin, [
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

// @desc    Delete user (admin only)
// @route   DELETE /api/auth/user/:id
// @access  Private/Admin
router.delete('/user/:id', protect, requireAdmin, asyncHandler(async (req, res) => {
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

module.exports = router;
