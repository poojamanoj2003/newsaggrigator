const express = require('express');
const { body, validationResult } = require('express-validator');
const Source = require('../models/Source');
const Article = require('../models/Article');
const { protect, requireAdmin, requireModerator } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get all sources
// @route   GET /api/sources
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { isActive: true };
  
  if (req.query.category) filter.category = req.query.category;
  if (req.query.type) filter.type = req.query.type;
  if (req.query.verified !== undefined) filter['verification.isVerified'] = req.query.verified === 'true';
  if (req.query.featured !== undefined) filter.isFeatured = req.query.featured === 'true';
  
  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }

  // Build sort
  let sort = {};
  if (req.query.sort === 'reliability') {
    sort = { 'reliability.score': -1, name: 1 };
  } else if (req.query.sort === 'articles') {
    sort = { 'statistics.totalArticles': -1, name: 1 };
  } else if (req.query.sort === 'name') {
    sort = { name: 1 };
  } else {
    sort = { 'reliability.score': -1, name: 1 };
  }

  const [sources, total] = await Promise.all([
    Source.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Source.countDocuments(filter)
  ]);

  return paginatedResponse(res, sources, page, limit, total, 'Sources retrieved successfully');
}));

// @desc    Get source by ID
// @route   GET /api/sources/:id
// @access  Public
router.get('/:id', asyncHandler(async (req, res) => {
  const source = await Source.findById(req.params.id)
    .populate('verification.verifiedBy', 'username');

  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  return successResponse(res, { source }, 'Source retrieved successfully');
}));

// @desc    Create new source
// @route   POST /api/sources
// @access  Private/Admin
router.post('/', protect, requireAdmin, [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('domain')
    .trim()
    .matches(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/)
    .withMessage('Please provide a valid domain'),
  body('url')
    .isURL()
    .withMessage('Please provide a valid URL'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('type')
    .optional()
    .isIn(['news', 'blog', 'government', 'academic', 'fact_check', 'social_media', 'other'])
    .withMessage('Please provide a valid source type'),
  body('category')
    .optional()
    .isIn(['politics', 'technology', 'science', 'health', 'business', 'entertainment', 'sports', 'world', 'environment', 'education', 'general', 'other'])
    .withMessage('Please provide a valid category')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { name, domain, url, description, type, category, location, contact, socialMedia } = req.body;

  // Check if source with same domain already exists
  const existingSource = await Source.findOne({ domain });
  if (existingSource) {
    return errorResponse(res, 'Source with this domain already exists', 400);
  }

  // Create source
  const source = await Source.create({
    name,
    domain,
    url,
    description,
    type,
    category,
    location,
    contact,
    socialMedia
  });

  return successResponse(res, { source }, 'Source created successfully', 201);
}));

// @desc    Update source
// @route   PUT /api/sources/:id
// @access  Private/Admin
router.put('/:id', protect, requireAdmin, [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('type')
    .optional()
    .isIn(['news', 'blog', 'government', 'academic', 'fact_check', 'social_media', 'other'])
    .withMessage('Please provide a valid source type'),
  body('category')
    .optional()
    .isIn(['politics', 'technology', 'science', 'health', 'business', 'entertainment', 'sports', 'world', 'environment', 'education', 'general', 'other'])
    .withMessage('Please provide a valid category')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const source = await Source.findById(req.params.id);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  const updateData = {};
  if (req.body.name) updateData.name = req.body.name;
  if (req.body.description) updateData.description = req.body.description;
  if (req.body.type) updateData.type = req.body.type;
  if (req.body.category) updateData.category = req.body.category;
  if (req.body.location) updateData.location = req.body.location;
  if (req.body.contact) updateData.contact = req.body.contact;
  if (req.body.socialMedia) updateData.socialMedia = req.body.socialMedia;

  const updatedSource = await Source.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  return successResponse(res, { source: updatedSource }, 'Source updated successfully');
}));

// @desc    Delete source
// @route   DELETE /api/sources/:id
// @access  Private/Admin
router.delete('/:id', protect, requireAdmin, asyncHandler(async (req, res) => {
  const source = await Source.findById(req.params.id);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  // Check if source has articles
  const articleCount = await Article.countDocuments({ source: req.params.id });
  if (articleCount > 0) {
    return errorResponse(res, 'Cannot delete source with existing articles', 400);
  }

  await Source.findByIdAndDelete(req.params.id);

  return successResponse(res, null, 'Source deleted successfully');
}));

// @desc    Update source reliability factors
// @route   PUT /api/sources/:id/reliability
// @access  Private/Moderator
router.put('/:id/reliability', protect, requireModerator, [
  body('factCheckAccuracy')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Fact check accuracy must be between 0 and 100'),
  body('sourceTransparency')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Source transparency must be between 0 and 100'),
  body('editorialStandards')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Editorial standards must be between 0 and 100'),
  body('biasRating')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Bias rating must be between 0 and 100'),
  body('citationQuality')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Citation quality must be between 0 and 100')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const source = await Source.findById(req.params.id);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  const factors = {};
  if (req.body.factCheckAccuracy !== undefined) factors.factCheckAccuracy = req.body.factCheckAccuracy;
  if (req.body.sourceTransparency !== undefined) factors.sourceTransparency = req.body.sourceTransparency;
  if (req.body.editorialStandards !== undefined) factors.editorialStandards = req.body.editorialStandards;
  if (req.body.biasRating !== undefined) factors.biasRating = req.body.biasRating;
  if (req.body.citationQuality !== undefined) factors.citationQuality = req.body.citationQuality;

  // Update reliability factors
  await source.updateReliabilityFactors(factors);

  const updatedSource = await Source.findById(req.params.id);

  return successResponse(res, { source: updatedSource }, 'Source reliability updated successfully');
}));

// @desc    Verify source
// @route   PUT /api/sources/:id/verify
// @access  Private/Admin
router.put('/:id/verify', protect, requireAdmin, [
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

// @desc    Flag source
// @route   POST /api/sources/:id/flag
// @access  Private
router.post('/:id/flag', protect, [
  body('reason')
    .isIn(['misinformation', 'bias', 'poor_quality', 'spam', 'other'])
    .withMessage('Please provide a valid flag reason'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { reason, description } = req.body;
  const sourceId = req.params.id;

  // Check if source exists
  const source = await Source.findById(sourceId);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  // Check if user has already flagged this source
  const existingFlag = source.flags.find(flag => 
    flag.user.toString() === req.user._id.toString()
  );

  if (existingFlag) {
    return errorResponse(res, 'You have already flagged this source', 400);
  }

  // Add flag
  await source.addFlag(req.user._id, reason, description);

  return successResponse(res, null, 'Source flagged successfully');
}));

// @desc    Get sources by reliability score
// @route   GET /api/sources/reliability/:minScore
// @access  Public
router.get('/reliability/:minScore', asyncHandler(async (req, res) => {
  const minScore = parseInt(req.params.minScore) || 60;
  const limit = parseInt(req.query.limit) || 20;

  const sources = await Source.findByReliability(minScore, limit);

  return successResponse(res, { sources }, `Sources with reliability score >= ${minScore} retrieved successfully`);
}));

// @desc    Get sources by category
// @route   GET /api/sources/category/:category
// @access  Public
router.get('/category/:category', asyncHandler(async (req, res) => {
  const { category } = req.params;
  const limit = parseInt(req.query.limit) || 20;

  const sources = await Source.findByCategory(category, limit);

  return successResponse(res, { sources }, `Sources in ${category} category retrieved successfully`);
}));

// @desc    Get verified sources
// @route   GET /api/sources/verified
// @access  Public
router.get('/verified', asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;

  const sources = await Source.findVerified(limit);

  return successResponse(res, { sources }, 'Verified sources retrieved successfully');
}));

// @desc    Get trending sources
// @route   GET /api/sources/trending
// @access  Public
router.get('/trending', asyncHandler(async (req, res) => {
  const timeRange = req.query.timeRange || '7d';
  const limit = parseInt(req.query.limit) || 10;

  const sources = await Source.findTrending(timeRange, limit);

  return successResponse(res, { sources }, 'Trending sources retrieved successfully');
}));

// @desc    Get source statistics
// @route   GET /api/sources/:id/stats
// @access  Public
router.get('/:id/stats', asyncHandler(async (req, res) => {
  const sourceId = req.params.id;

  // Check if source exists
  const source = await Source.findById(sourceId);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  // Get article statistics
  const articleStats = await Article.aggregate([
    { $match: { source: source._id } },
    {
      $group: {
        _id: null,
        totalArticles: { $sum: 1 },
        approvedArticles: { $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] } },
        rejectedArticles: { $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] } },
        pendingArticles: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
        totalViews: { $sum: '$statistics.views' },
        totalVotes: { $sum: '$statistics.totalVotes' },
        averageFactCheckScore: { $avg: '$factCheck.factCheckScore' }
      }
    }
  ]);

  const stats = {
    source: {
      name: source.name,
      domain: source.domain,
      reliability: source.reliability,
      verification: source.verification
    },
    articles: articleStats[0] || {
      totalArticles: 0,
      approvedArticles: 0,
      rejectedArticles: 0,
      pendingArticles: 0,
      totalViews: 0,
      totalVotes: 0,
      averageFactCheckScore: 0
    }
  };

  return successResponse(res, { stats }, 'Source statistics retrieved successfully');
}));

// @desc    Get flagged sources (moderator/admin only)
// @route   GET /api/sources/moderation/flagged
// @access  Private/Moderator
router.get('/moderation/flagged', protect, requireModerator, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [sources, total] = await Promise.all([
    Source.find({ 'flags.0': { $exists: true } })
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit),
    Source.countDocuments({ 'flags.0': { $exists: true } })
  ]);

  return paginatedResponse(res, sources, page, limit, total, 'Flagged sources retrieved successfully');
}));

// @desc    Toggle source featured status
// @route   PUT /api/sources/:id/featured
// @access  Private/Admin
router.put('/:id/featured', protect, requireAdmin, [
  body('isFeatured')
    .isBoolean()
    .withMessage('isFeatured must be a boolean')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { isFeatured } = req.body;
  const sourceId = req.params.id;

  const source = await Source.findById(sourceId);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  source.isFeatured = isFeatured;
  await source.save();

  const status = isFeatured ? 'featured' : 'unfeatured';
  return successResponse(res, { source }, `Source ${status} successfully`);
}));

// @desc    Toggle source active status
// @route   PUT /api/sources/:id/status
// @access  Private/Admin
router.put('/:id/status', protect, requireAdmin, [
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
  const sourceId = req.params.id;

  const source = await Source.findById(sourceId);
  if (!source) {
    return errorResponse(res, 'Source not found', 404);
  }

  source.isActive = isActive;
  await source.save();

  const status = isActive ? 'activated' : 'deactivated';
  return successResponse(res, { source }, `Source ${status} successfully`);
}));

module.exports = router;
