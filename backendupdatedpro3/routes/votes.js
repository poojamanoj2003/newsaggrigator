const express = require('express');
const { body, validationResult } = require('express-validator');
const Vote = require('../models/Vote');
const { protect, requireAdmin } = require('../middleware/auth');
const { asyncHandler, successResponse, errorResponse, paginatedResponse } = require('../middleware/error');

const router = express.Router();

// @desc    Get user's voting history
// @route   GET /api/votes/history
// @access  Private
router.get('/history', protect, asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  const [votes, total] = await Promise.all([
    Vote.getUserVotingHistory(req.user._id, limit),
    Vote.countDocuments({ user: req.user._id })
  ]);

  return paginatedResponse(res, votes, page, limit, total, 'Voting history retrieved successfully');
}));

// @desc    Get user's voting statistics
// @route   GET /api/votes/stats
// @access  Private
router.get('/stats', protect, asyncHandler(async (req, res) => {
  const stats = await Vote.getUserVoteStats(req.user._id);

  return successResponse(res, { stats }, 'Voting statistics retrieved successfully');
}));

// @desc    Get recent votes for a target
// @route   GET /api/votes/target/:targetId
// @access  Public
router.get('/target/:targetId', asyncHandler(async (req, res) => {
  const { targetId } = req.params;
  const { targetType } = req.query;
  const limit = parseInt(req.query.limit) || 20;

  if (!targetType || !['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  const votes = await Vote.getRecentVotes(targetId, targetType, limit);

  return successResponse(res, { votes }, 'Recent votes retrieved successfully');
}));

// @desc    Get vote count for a target
// @route   GET /api/votes/count/:targetId
// @access  Public
router.get('/count/:targetId', asyncHandler(async (req, res) => {
  const { targetId } = req.params;
  const { targetType, voteType } = req.query;

  if (!targetType || !['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  if (!voteType || !['upvote', 'downvote', 'credible', 'not_credible', 'helpful', 'not_helpful'].includes(voteType)) {
    return errorResponse(res, 'Vote type is required and must be valid', 400);
  }

  const voteCount = await Vote.getVoteCount(targetId, targetType, voteType);

  return successResponse(res, { voteCount: voteCount[0] || { totalVotes: 0, positiveVotes: 0, negativeVotes: 0 } }, 'Vote count retrieved successfully');
}));

// @desc    Check if user has voted on a target
// @route   GET /api/votes/check/:targetId
// @access  Private
router.get('/check/:targetId', protect, asyncHandler(async (req, res) => {
  const { targetId } = req.params;
  const { targetType, voteType } = req.query;

  if (!targetType || !['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  if (!voteType || !['upvote', 'downvote', 'credible', 'not_credible', 'helpful', 'not_helpful'].includes(voteType)) {
    return errorResponse(res, 'Vote type is required and must be valid', 400);
  }

  const hasVoted = await Vote.hasUserVoted(req.user._id, targetId, targetType, voteType);

  return successResponse(res, { hasVoted }, 'Vote check completed successfully');
}));

// @desc    Get trending votes
// @route   GET /api/votes/trending
// @access  Public
router.get('/trending', asyncHandler(async (req, res) => {
  const { targetType, timeRange } = req.query;
  const limit = parseInt(req.query.limit) || 10;

  if (!targetType || !['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  const trendingVotes = await Vote.getTrendingVotes(targetType, timeRange, limit);

  return successResponse(res, { trendingVotes }, 'Trending votes retrieved successfully');
}));

// @desc    Get user's votes by type
// @route   GET /api/votes/type/:voteType
// @access  Private
router.get('/type/:voteType', protect, asyncHandler(async (req, res) => {
  const { voteType } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  if (!['upvote', 'downvote', 'credible', 'not_credible', 'helpful', 'not_helpful'].includes(voteType)) {
    return errorResponse(res, 'Invalid vote type', 400);
  }

  const [votes, total] = await Promise.all([
    Vote.find({ user: req.user._id, voteType })
      .populate('target', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Vote.countDocuments({ user: req.user._id, voteType })
  ]);

  return paginatedResponse(res, votes, page, limit, total, `${voteType} votes retrieved successfully`);
}));

// @desc    Get votes by target type
// @route   GET /api/votes/target-type/:targetType
// @access  Public
router.get('/target-type/:targetType', asyncHandler(async (req, res) => {
  const { targetType } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  if (!['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  const [votes, total] = await Promise.all([
    Vote.find({ targetType })
      .populate('user', 'username reputation')
      .populate('target', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Vote.countDocuments({ targetType })
  ]);

  return paginatedResponse(res, votes, page, limit, total, `${targetType} votes retrieved successfully`);
}));

// @desc    Get user's recent voting activity
// @route   GET /api/votes/activity
// @access  Private
router.get('/activity', protect, asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const timeRange = req.query.timeRange || '7d';

  let timeFilter = {};
  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const votes = await Vote.find({ user: req.user._id, ...timeFilter })
    .populate('target', 'title')
    .sort({ createdAt: -1 })
    .limit(limit);

  return successResponse(res, { votes }, 'Recent voting activity retrieved successfully');
}));

// @desc    Get voting analytics (admin only)
// @route   GET /api/votes/analytics
// @access  Private/Admin
router.get('/analytics', protect, requireAdmin, asyncHandler(async (req, res) => {
  const timeRange = req.query.timeRange || '7d';
  const targetType = req.query.targetType;

  let timeFilter = {};
  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  let matchFilter = { ...timeFilter };
  if (targetType) {
    matchFilter.targetType = targetType;
  }

  const analytics = await Vote.aggregate([
    { $match: matchFilter },
    {
      $group: {
        _id: {
          targetType: '$targetType',
          voteType: '$voteType',
          date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }
        },
        count: { $sum: 1 },
        positiveVotes: { $sum: { $cond: [{ $eq: ['$value', 1] }, 1, 0] } },
        negativeVotes: { $sum: { $cond: [{ $eq: ['$value', -1] }, 1, 0] } }
      }
    },
    {
      $sort: { '_id.date': -1 }
    }
  ]);

  return successResponse(res, { analytics }, 'Voting analytics retrieved successfully');
}));

// @desc    Get user voting patterns
// @route   GET /api/votes/patterns/:userId
// @access  Public
router.get('/patterns/:userId', asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const timeRange = req.query.timeRange || '30d';

  let timeFilter = {};
  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const patterns = await Vote.aggregate([
    { $match: { user: userId, ...timeFilter } },
    {
      $group: {
        _id: {
          targetType: '$targetType',
          voteType: '$voteType'
        },
        count: { $sum: 1 },
        percentage: { $avg: '$value' }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  return successResponse(res, { patterns }, 'User voting patterns retrieved successfully');
}));

// @desc    Get vote distribution by time
// @route   GET /api/votes/distribution
// @access  Public
router.get('/distribution', asyncHandler(async (req, res) => {
  const { targetType, voteType, timeRange } = req.query;
  const limit = parseInt(req.query.limit) || 20;

  if (!targetType || !['article', 'annotation'].includes(targetType)) {
    return errorResponse(res, 'Target type must be article or annotation', 400);
  }

  let timeFilter = {};
  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  let matchFilter = { targetType, ...timeFilter };
  if (voteType) {
    matchFilter.voteType = voteType;
  }

  const distribution = await Vote.aggregate([
    { $match: matchFilter },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          voteType: '$voteType'
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { '_id.date': -1 }
    },
    { $limit: limit }
  ]);

  return successResponse(res, { distribution }, 'Vote distribution retrieved successfully');
}));

module.exports = router;
