const express = require('express');
const { body, validationResult } = require('express-validator');
const Article = require('../models/Article');
const Source = require('../models/Source');
const Vote = require('../models/Vote');
const User = require('../models/User');
const { protect, requireModerator, requireOwnership } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get all articles
// @route   GET /api/articles
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { status: 'approved' };
  
  if (req.query.category) filter.category = req.query.category;
  if (req.query.source) filter.source = req.query.source;
  if (req.query.author) filter.author = req.query.author;
  if (req.query.featured !== undefined) filter.featured = req.query.featured === 'true';
  if (req.query.trending !== undefined) filter.trending = req.query.trending === 'true';
  
  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }

  // Build sort
  let sort = {};
  if (req.query.sort === 'popular') {
    sort = { 'statistics.totalVotes': -1, createdAt: -1 };
  } else if (req.query.sort === 'recent') {
    sort = { createdAt: -1 };
  } else if (req.query.sort === 'factCheck') {
    sort = { 'factCheck.factCheckScore': -1, createdAt: -1 };
  } else {
    sort = { createdAt: -1 };
  }

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .populate('author', 'username reputation')
      .populate('source', 'name domain reliability')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Article.countDocuments(filter)
  ]);

  return paginatedResponse(res, articles, page, limit, total, 'Articles retrieved successfully');
}));

// @desc    Get article by ID
// @route   GET /api/articles/:id
// @access  Public
router.get('/:id([0-9a-fA-F]{24})', asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id)
    .populate('author', 'username reputation profile')
    .populate('source', 'name domain reliability description')
    .populate('moderation.moderatedBy', 'username');

  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Increment view count
  await article.incrementView();

  return successResponse(res, { article }, 'Article retrieved successfully');
}));

// @desc    Submit new article
// @route   POST /api/articles
// @access  Private
router.post('/', protect, [
  body('title')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Title must be between 10 and 200 characters'),
  body('summary')
    .trim()
    .isLength({ min: 20, max: 500 })
    .withMessage('Summary must be between 20 and 500 characters'),
  body('content')
    .trim()
    .isLength({ min: 100 })
    .withMessage('Content must be at least 100 characters'),
  body('url')
    .isURL()
    .withMessage('Please provide a valid URL'),
  body('category')
    .isIn(['politics', 'technology', 'science', 'health', 'business', 'entertainment', 'sports', 'world', 'environment', 'education', 'other'])
    .withMessage('Please provide a valid category'),
  body('tags')
    .optional()
    .isArray({ max: 10 })
    .withMessage('Tags must be an array with maximum 10 items'),
  body('source')
    .notEmpty()
    .withMessage('Source is required')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { title, summary, content, url, category, tags, source } = req.body;

  // Check if source exists
  const sourceDoc = await Source.findById(source);
  if (!sourceDoc) {
    return errorResponse(res, 'Source not found', 404);
  }

  // Check if article with same URL already exists
  const existingArticle = await Article.findOne({ url });
  if (existingArticle) {
    return errorResponse(res, 'Article with this URL already exists', 400);
  }

  // Create article
  const article = await Article.create({
    title,
    summary,
    content,
    url,
    category,
    tags: tags || [],
    source: sourceDoc._id,
    author: req.user._id,
    metadata: {
      authorName: req.user.username,
      sourceName: sourceDoc.name
    }
  });

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.articlesSubmitted': 1 }
  });

  // Update source statistics
  await Source.findByIdAndUpdate(source, {
    $inc: { 'statistics.totalArticles': 1 }
  });

  const populatedArticle = await Article.findById(article._id)
    .populate('author', 'username reputation')
    .populate('source', 'name domain');

  return successResponse(res, { article: populatedArticle }, 'Article submitted successfully', 201);
}));

// @desc    Update article
// @route   PUT /api/articles/:id
// @access  Private (Owner or Admin)
router.put('/:id([0-9a-fA-F]{24})', protect, requireOwnership('Article'), [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Title must be between 10 and 200 characters'),
  body('summary')
    .optional()
    .trim()
    .isLength({ min: 20, max: 500 })
    .withMessage('Summary must be between 20 and 500 characters'),
  body('content')
    .optional()
    .trim()
    .isLength({ min: 100 })
    .withMessage('Content must be at least 100 characters'),
  body('category')
    .optional()
    .isIn(['politics', 'technology', 'science', 'health', 'business', 'entertainment', 'sports', 'world', 'environment', 'education', 'other'])
    .withMessage('Please provide a valid category'),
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

  // Only allow updates if article is pending or if user is admin
  const article = await Article.findById(req.params.id);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  if (article.status !== 'pending' && req.user.role !== 'admin') {
    return errorResponse(res, 'Cannot update approved/rejected articles', 400);
  }

  const updateData = {};
  if (req.body.title) updateData.title = req.body.title;
  if (req.body.summary) updateData.summary = req.body.summary;
  if (req.body.content) updateData.content = req.body.content;
  if (req.body.category) updateData.category = req.body.category;
  if (req.body.tags) updateData.tags = req.body.tags;

  const updatedArticle = await Article.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  )
  .populate('author', 'username reputation')
  .populate('source', 'name domain');

  return successResponse(res, { article: updatedArticle }, 'Article updated successfully');
}));

// @desc    Delete article
// @route   DELETE /api/articles/:id
// @access  Private (Owner or Admin)
router.delete('/:id([0-9a-fA-F]{24})', protect, requireOwnership('Article'), asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Only allow deletion if article is pending or if user is admin
  if (article.status !== 'pending' && req.user.role !== 'admin') {
    return errorResponse(res, 'Cannot delete approved/rejected articles', 400);
  }

  await Article.findByIdAndDelete(req.params.id);

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.articlesSubmitted': -1 }
  });

  // Update source statistics
  await Source.findByIdAndUpdate(article.source, {
    $inc: { 'statistics.totalArticles': -1 }
  });

  return successResponse(res, null, 'Article deleted successfully');
}));

// @desc    Vote on article
// @route   POST /api/articles/:id/vote
// @access  Private
router.post('/:id([0-9a-fA-F]{24})/vote', protect, [
  body('voteType')
    .isIn(['upvote', 'downvote'])
    .withMessage('Vote type must be upvote or downvote')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { voteType } = req.body;
  const articleId = req.params.id;

  // Check if article exists
  const article = await Article.findById(articleId);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Check if user has already voted
  const existingVote = await Vote.findOne({
    user: req.user._id,
    target: articleId,
    targetType: 'article',
    voteType
  });

  if (existingVote) {
    return errorResponse(res, 'You have already voted on this article', 400);
  }

  // Create vote
  const vote = await Vote.create({
    user: req.user._id,
    target: articleId,
    targetType: 'article',
    voteType,
    metadata: {
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    }
  });

  // Update article statistics
  if (voteType === 'upvote') {
    article.statistics.upvotes += 1;
  } else {
    article.statistics.downvotes += 1;
  }
  article.statistics.totalVotes += 1;
  await article.save();

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.votesCast': 1 }
  });

  return successResponse(res, { vote }, 'Vote recorded successfully');
}));

// @desc    Remove vote from article
// @route   DELETE /api/articles/:id/vote
// @access  Private
router.delete('/:id([0-9a-fA-F]{24})/vote', protect, [
  body('voteType')
    .isIn(['upvote', 'downvote'])
    .withMessage('Vote type must be upvote or downvote')
], asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errorResponse(res, 'Validation failed', 400, errors.array());
  }

  const { voteType } = req.body;
  const articleId = req.params.id;

  // Find and delete vote
  const vote = await Vote.findOneAndDelete({
    user: req.user._id,
    target: articleId,
    targetType: 'article',
    voteType
  });

  if (!vote) {
    return errorResponse(res, 'Vote not found', 404);
  }

  // Update article statistics
  const article = await Article.findById(articleId);
  if (voteType === 'upvote') {
    article.statistics.upvotes = Math.max(0, article.statistics.upvotes - 1);
  } else {
    article.statistics.downvotes = Math.max(0, article.statistics.downvotes - 1);
  }
  article.statistics.totalVotes = Math.max(0, article.statistics.totalVotes - 1);
  await article.save();

  // Update user statistics
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'statistics.votesCast': -1 }
  });

  return successResponse(res, null, 'Vote removed successfully');
}));

// @desc    Flag article
// @route   POST /api/articles/:id/flag
// @access  Private
router.post('/:id/flag', protect, [
  body('reason')
    .isIn(['misinformation', 'inappropriate', 'duplicate', 'spam', 'other'])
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
  const articleId = req.params.id;

  // Check if article exists
  const article = await Article.findById(articleId);
  if (!article) {
    return errorResponse(res, 'Article not found', 404);
  }

  // Check if user has already flagged this article
  const existingFlag = article.flags.find(flag => 
    flag.user.toString() === req.user._id.toString()
  );

  if (existingFlag) {
    return errorResponse(res, 'You have already flagged this article', 400);
  }

  // Add flag
  await article.addFlag(req.user._id, reason, description);

  return successResponse(res, null, 'Article flagged successfully');
}));

// @desc    Get trending articles
// @route   GET /api/articles/trending
// @access  Public
router.get('/trending', asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const timeRange = req.query.timeRange || '7d';

  const articles = await Article.findTrending(limit);

  return successResponse(res, { articles }, 'Trending articles retrieved successfully');
}));

// @desc    Get articles by category
// @route   GET /api/articles/category/:category
// @access  Public
router.get('/category/:category', asyncHandler(async (req, res) => {
  const { category } = req.params;
  const limit = parseInt(req.query.limit) || 20;

  const articles = await Article.findByCategory(category, limit);

  return successResponse(res, { articles }, `Articles in ${category} category retrieved successfully`);
}));

// @desc    Get pending articles (moderator/admin only)
// @route   GET /api/articles/pending
// @access  Private/Moderator
router.get('/moderation/pending', protect, requireModerator, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [articles, total] = await Promise.all([
    Article.findPending()
      .populate('author', 'username reputation')
      .populate('source', 'name domain')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Article.countDocuments({ status: 'pending' })
  ]);

  return paginatedResponse(res, articles, page, limit, total, 'Pending articles retrieved successfully');
}));

// @desc    Approve article (moderator/admin only)
// @route   PUT /api/articles/:id/approve
// @access  Private/Moderator
router.put('/:id([0-9a-fA-F]{24})/approve', protect, requireModerator, [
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

  // Update source statistics
  await Source.findByIdAndUpdate(article.source, {
    $inc: { 'statistics.approvedArticles': 1 }
  });

  const updatedArticle = await Article.findById(articleId)
    .populate('author', 'username reputation')
    .populate('source', 'name domain');

  return successResponse(res, { article: updatedArticle }, 'Article approved successfully');
}));

// @desc    Reject article (moderator/admin only)
// @route   PUT /api/articles/:id/reject
// @access  Private/Moderator
router.put('/:id([0-9a-fA-F]{24})/reject', protect, requireModerator, [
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

  // Update source statistics
  await Source.findByIdAndUpdate(article.source, {
    $inc: { 'statistics.rejectedArticles': 1 }
  });

  const updatedArticle = await Article.findById(articleId)
    .populate('author', 'username reputation')
    .populate('source', 'name domain');

  return successResponse(res, { article: updatedArticle }, 'Article rejected successfully');
}));

// @desc    Get flagged articles (moderator/admin only)
// @route   GET /api/articles/moderation/flagged
// @access  Private/Moderator
router.get('/moderation/flagged', protect, requireModerator, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [articles, total] = await Promise.all([
    Article.find({ 'flags.0': { $exists: true } })
      .populate('author', 'username reputation')
      .populate('source', 'name domain')
      .populate('flags.user', 'username')
      .sort({ 'flags.0.timestamp': -1 })
      .skip(skip)
      .limit(limit),
    Article.countDocuments({ 'flags.0': { $exists: true } })
  ]);

  return paginatedResponse(res, articles, page, limit, total, 'Flagged articles retrieved successfully');
}));

module.exports = router;
