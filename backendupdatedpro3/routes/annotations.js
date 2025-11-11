const express = require('express');
const { body, validationResult } = require('express-validator');
const Annotation = require('../models/Annotation');
const Article = require('../models/Article');
const Vote = require('../models/Vote');
const User = require('../models/User');
const { protect, requireModerator, requireOwnership } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get annotations for an article
// @route   GET /api/annotations/article/:articleId
// @access  Public
router.get('/article/:articleId', asyncHandler(async (req, res) => {
  const { articleId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Check if article exists
  const article = await Article.findById(articleId);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Build filter
  const filter = { 
    article: articleId, 
    status: 'approved',
    parentAnnotation: { $exists: false } // Only top-level annotations
  };

  if (req.query.type) filter.type = req.query.type;
  if (req.query.conclusion) filter['evidence.conclusion'] = req.query.conclusion;

  const [annotations, total] = await Promise.all([
    Annotation.find(filter)
      .populate('author', 'username reputation')
      .populate('replies')
      .sort({ 'statistics.credibilityScore': -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Annotation.countDocuments(filter)
  ]);

  return paginatedResponse(res, annotations, page, limit, total, 'Annotations retrieved successfully');
}));

// @desc    Get annotation by ID
// @route   GET /api/annotations/:id
// @access  Public
router.get('/:id', asyncHandler(async (req, res) => {
  const annotation = await Annotation.findById(req.params.id)
    .populate('author', 'username reputation profile')
    .populate('article', 'title category')
    .populate('replies')
    .populate('moderation.moderatedBy', 'username');

  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  return successResponse(res, { annotation }, 'Annotation retrieved successfully');
}));

// @desc    Create new annotation
// @route   POST /api/annotations
// @access  Private
router.post('/', protect, [
  body('article')
    .notEmpty()
    .withMessage('Article ID is required'),
  body('type')
    .isIn(['fact_check', 'correction', 'context', 'source_verification'])
    .withMessage('Please provide a valid annotation type'),
  body('claim.text')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Claim text must be between 20 and 1000 characters'),
  body('claim.highlightedText')
    .trim()
    .notEmpty()
    .withMessage('Highlighted text is required'),
  body('evidence.summary')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Evidence summary must be between 20 and 1000 characters'),
  body('evidence.conclusion')
    .isIn(['true', 'false', 'misleading', 'unverified', 'partially_true'])
    .withMessage('Please provide a valid conclusion'),
  body('evidence.confidence')
    .isInt({ min: 1, max: 5 })
    .withMessage('Confidence must be between 1 and 5'),
  body('evidence.sources')
    .isArray({ min: 1 })
    .withMessage('At least one source is required'),
  body('evidence.sources.*.url')
    .isURL()
    .withMessage('Please provide valid source URLs'),
  body('tags')
    .optional()
    .isArray({ max: 10 })
    .withMessage('Tags must be an array with maximum 10 items'),
  body('parentAnnotation')
    .optional()
    .isMongoId()
    .withMessage('Parent annotation must be a valid ID')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { 
    article, 
    type, 
    claim, 
    evidence, 
    tags, 
    parentAnnotation 
  } = req.body;

  // Check if article exists
  const articleDoc = await Article.findById(article);
  if (!articleDoc) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Check if parent annotation exists (if provided)
  if (parentAnnotation) {
    const parent = await Annotation.findById(parentAnnotation);
    if (!parent) {
      return errorResponse(res, 'Parent annotation not found', 404);
    }
    if (parent.article.toString() !== article) {
      return errorResponse(res, 'Parent annotation must belong to the same article', 400);
    }
  }

  // Create annotation
  const annotation = await Annotation.create({
    article,
    type,
    claim,
    evidence,
    tags: tags || [],
    author: req.user._id,
    parentAnnotation: parentAnnotation || null
  });

  // Update article annotation count
  await Article.findByIdAndUpdate(article, {
    $inc: { 'statistics.annotationCount': 1 }
  });

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.annotationsCreated': 1 }
  });

  // If this is a reply, add it to parent's replies
  if (parentAnnotation) {
    await Annotation.findByIdAndUpdate(parentAnnotation, {
      $push: { replies: annotation._id }
    });
  }

  const populatedAnnotation = await Annotation.findById(annotation._id)
    .populate('author', 'username reputation')
    .populate('article', 'title category');

  return successResponse(res, { annotation: populatedAnnotation }, 'Annotation created successfully', 201);
}));

// @desc    Update annotation
// @route   PUT /api/annotations/:id
// @access  Private (Owner or Admin)
router.put('/:id', protect, requireOwnership('Annotation'), [
  body('claim.text')
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Claim text must be between 20 and 1000 characters'),
  body('evidence.summary')
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Evidence summary must be between 20 and 1000 characters'),
  body('evidence.conclusion')
    .optional()
    .isIn(['true', 'false', 'misleading', 'unverified', 'partially_true'])
    .withMessage('Please provide a valid conclusion'),
  body('evidence.confidence')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Confidence must be between 1 and 5'),
  body('tags')
    .optional()
    .isArray({ max: 10 })
    .withMessage('Tags must be an array with maximum 10 items')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  // Only allow updates if annotation is pending or if user is admin
  const annotation = await Annotation.findById(req.params.id);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  if (annotation.status !== 'pending' && req.user.role !== 'admin') {
    return errorResponse(res, 'Cannot update approved/rejected annotations', 400);
  }

  const updateData = {};
  if (req.body.claim) updateData.claim = { ...annotation.claim, ...req.body.claim };
  if (req.body.evidence) updateData.evidence = { ...annotation.evidence, ...req.body.evidence };
  if (req.body.tags) updateData.tags = req.body.tags;

  const updatedAnnotation = await Annotation.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  )
  .populate('author', 'username reputation')
  .populate('article', 'title category');

  return successResponse(res, { annotation: updatedAnnotation }, 'Annotation updated successfully');
}));

// @desc    Delete annotation
// @route   DELETE /api/annotations/:id
// @access  Private (Owner or Admin)
router.delete('/:id', protect, requireOwnership('Annotation'), asyncHandler(async (req, res) => {
  const annotation = await Annotation.findById(req.params.id);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  // Only allow deletion if annotation is pending or if user is admin
  if (annotation.status !== 'pending' && req.user.role !== 'admin') {
    return errorResponse(res, 'Cannot delete approved/rejected annotations', 400);
  }

  // Remove from parent's replies if this is a reply
  if (annotation.parentAnnotation) {
    await Annotation.findByIdAndUpdate(annotation.parentAnnotation, {
      $pull: { replies: annotation._id }
    });
  }

  await Annotation.findByIdAndDelete(req.params.id);

  // Update article annotation count
  await Article.findByIdAndUpdate(annotation.article, {
    $inc: { 'statistics.annotationCount': -1 }
  });

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.annotationsCreated': -1 }
  });

  return successResponse(res, null, 'Annotation deleted successfully');
}));

// @desc    Vote on annotation credibility
// @route   POST /api/annotations/:id/vote
// @access  Private
router.post('/:id/vote', protect, [
  body('isCredible')
    .isBoolean()
    .withMessage('isCredible must be a boolean'),
  body('isHelpful')
    .optional()
    .isBoolean()
    .withMessage('isHelpful must be a boolean')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { isCredible, isHelpful } = req.body;
  const annotationId = req.params.id;

  // Check if annotation exists
  const annotation = await Annotation.findById(annotationId);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  // Check if user has already voted
  const voteType = isCredible ? 'credible' : 'not_credible';
  const existingVote = await Vote.findOne({
    user: req.user._id,
    target: annotationId,
    targetType: 'annotation',
    voteType
  });

  if (existingVote) {
    return errorResponse(res, 'You have already voted on this annotation', 400);
  }

  // Create vote
  const vote = await Vote.create({
    user: req.user._id,
    target: annotationId,
    targetType: 'annotation',
    voteType,
    metadata: {
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    }
  });

  // Update annotation statistics
  await annotation.addVote(isCredible, isHelpful);

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.votesCast': 1 }
  });

  return successResponse(res, { vote }, 'Vote recorded successfully');
}));

// @desc    Remove vote from annotation
// @route   DELETE /api/annotations/:id/vote
// @access  Private
router.delete('/:id/vote', protect, [
  body('isCredible')
    .isBoolean()
    .withMessage('isCredible must be a boolean'),
  body('isHelpful')
    .optional()
    .isBoolean()
    .withMessage('isHelpful must be a boolean')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { isCredible, isHelpful } = req.body;
  const annotationId = req.params.id;

  // Find and delete vote
  const voteType = isCredible ? 'credible' : 'not_credible';
  const vote = await Vote.findOneAndDelete({
    user: req.user._id,
    target: annotationId,
    targetType: 'annotation',
    voteType
  });

  if (!vote) {
    return errorResponse(res, 'Vote not found', 404);
  }

  // Update annotation statistics
  const annotation = await Annotation.findById(annotationId);
  await annotation.removeVote(isCredible, isHelpful);

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.votesCast': -1 }
  });

  return successResponse(res, null, 'Vote removed successfully');
}));

// @desc    Flag annotation
// @route   POST /api/annotations/:id/flag
// @access  Private
router.post('/:id/flag', protect, [
  body('reason')
    .isIn(['inappropriate', 'spam', 'misleading', 'duplicate', 'other'])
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
  const annotationId = req.params.id;

  // Check if annotation exists
  const annotation = await Annotation.findById(annotationId);
  if (!annotation) {
    return errorResponse(res, 'Annotation not found', 404);
  }

  // Check if user has already flagged this annotation
  const existingFlag = annotation.flags.find(flag => 
    flag.user.toString() === req.user._id.toString()
  );

  if (existingFlag) {
    return errorResponse(res, 'You have already flagged this annotation', 400);
  }

  // Add flag
  await annotation.addFlag(req.user._id, reason, description);

  return successResponse(res, null, 'Annotation flagged successfully');
}));

// @desc    Get pending annotations (moderator/admin only)
// @route   GET /api/annotations/moderation/pending
// @access  Private/Moderator
router.get('/moderation/pending', protect, requireModerator, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [annotations, total] = await Promise.all([
    Annotation.findPending()
      .populate('author', 'username reputation')
      .populate('article', 'title category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Annotation.countDocuments({ status: 'pending' })
  ]);

  return paginatedResponse(res, annotations, page, limit, total, 'Pending annotations retrieved successfully');
}));

// @desc    Approve annotation (moderator/admin only)
// @route   PUT /api/annotations/:id/approve
// @access  Private/Moderator
router.put('/:id/approve', protect, requireModerator, [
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

  const updatedAnnotation = await Annotation.findById(annotationId)
    .populate('author', 'username reputation')
    .populate('article', 'title category');

  return successResponse(res, { annotation: updatedAnnotation }, 'Annotation approved successfully');
}));

// @desc    Reject annotation (moderator/admin only)
// @route   PUT /api/annotations/:id/reject
// @access  Private/Moderator
router.put('/:id/reject', protect, requireModerator, [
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

  const updatedAnnotation = await Annotation.findById(annotationId)
    .populate('author', 'username reputation')
    .populate('article', 'title category');

  return successResponse(res, { annotation: updatedAnnotation }, 'Annotation rejected successfully');
}));

// @desc    Get flagged annotations (moderator/admin only)
// @route   GET /api/annotations/moderation/flagged
// @access  Private/Moderator
router.get('/moderation/flagged', protect, requireModerator, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [annotations, total] = await Promise.all([
    Annotation.find({ 'flags.0': { $exists: true } })
      .populate('author', 'username reputation')
      .populate('article', 'title category')
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit),
    Annotation.countDocuments({ 'flags.0': { $exists: true } })
  ]);

  return paginatedResponse(res, annotations, page, limit, total, 'Flagged annotations retrieved successfully');
}));

// @desc    Get annotations by credibility score
// @route   GET /api/annotations/credibility/:minScore
// @access  Public
router.get('/credibility/:minScore', asyncHandler(async (req, res) => {
  const minScore = parseInt(req.params.minScore) || 60;
  const limit = parseInt(req.query.limit) || 20;

  const annotations = await Annotation.findByCredibility(minScore, limit);

  return successResponse(res, { annotations }, `Annotations with credibility score >= ${minScore} retrieved successfully`);
}));

// @desc    Get user's annotations
// @route   GET /api/annotations/user/:userId
// @access  Public
router.get('/user/:userId', asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Check if user exists
  const user = await User.findById(userId);
  if (!user) {
    return errorResponse(res, 'User not found', 404);
  }

  const [annotations, total] = await Promise.all([
    Annotation.find({ author: userId, status: 'approved' })
      .populate('article', 'title category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Annotation.countDocuments({ author: userId, status: 'approved' })
  ]);

  return paginatedResponse(res, annotations, page, limit, total, 'User annotations retrieved successfully');
}));

module.exports = router;
