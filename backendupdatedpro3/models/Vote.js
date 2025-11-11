const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  targetType: {
    type: String,
    enum: ['article', 'annotation'],
    required: [true, 'Target type is required']
  },
  target: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, 'Target is required'],
    refPath: 'targetType'
  },
  voteType: {
    type: String,
    enum: ['upvote', 'downvote', 'credible', 'not_credible', 'helpful', 'not_helpful'],
    required: [true, 'Vote type is required']
  },
  value: {
    type: Number,
    required: [true, 'Vote value is required'],
    enum: [1, -1]
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  isAnonymous: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Compound unique index to prevent duplicate votes
voteSchema.index({ user: 1, target: 1, targetType: 1, voteType: 1 }, { unique: true });

// Indexes for performance
voteSchema.index({ target: 1, targetType: 1, voteType: 1 });
voteSchema.index({ user: 1, createdAt: -1 });
voteSchema.index({ target: 1, createdAt: -1 });

// Pre-save middleware to set vote value based on vote type
voteSchema.pre('save', function(next) {
  if (this.voteType === 'upvote' || this.voteType === 'credible' || this.voteType === 'helpful') {
    this.value = 1;
  } else if (this.voteType === 'downvote' || this.voteType === 'not_credible' || this.voteType === 'not_helpful') {
    this.value = -1;
  }
  next();
});

// Method to get vote value as string
voteSchema.methods.getVoteValueString = function() {
  return this.value === 1 ? 'positive' : 'negative';
};

// Method to check if vote is positive
voteSchema.methods.isPositive = function() {
  return this.value === 1;
};

// Method to check if vote is negative
voteSchema.methods.isNegative = function() {
  return this.value === -1;
};

// Static method to find user's vote on a target
voteSchema.statics.findUserVote = function(userId, targetId, targetType, voteType) {
  return this.findOne({
    user: userId,
    target: targetId,
    targetType: targetType,
    voteType: voteType
  });
};

// Static method to get vote count for a target
voteSchema.statics.getVoteCount = function(targetId, targetType, voteType) {
  return this.aggregate([
    {
      $match: {
        target: mongoose.Types.ObjectId(targetId),
        targetType: targetType,
        voteType: voteType
      }
    },
    {
      $group: {
        _id: null,
        totalVotes: { $sum: 1 },
        positiveVotes: { $sum: { $cond: [{ $eq: ['$value', 1] }, 1, 0] } },
        negativeVotes: { $sum: { $cond: [{ $eq: ['$value', -1] }, 1, 0] } }
      }
    }
  ]);
};

// Static method to get user's voting history
voteSchema.statics.getUserVotingHistory = function(userId, limit = 50) {
  return this.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('target', 'title')
    .populate('user', 'username');
};

// Static method to get recent votes for a target
voteSchema.statics.getRecentVotes = function(targetId, targetType, limit = 20) {
  return this.find({ target: targetId, targetType: targetType })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('user', 'username reputation');
};

// Static method to check if user has voted
voteSchema.statics.hasUserVoted = function(userId, targetId, targetType, voteType) {
  return this.exists({
    user: userId,
    target: targetId,
    targetType: targetType,
    voteType: voteType
  });
};

// Static method to get vote statistics for a user
voteSchema.statics.getUserVoteStats = function(userId) {
  return this.aggregate([
    {
      $match: { user: mongoose.Types.ObjectId(userId) }
    },
    {
      $group: {
        _id: '$targetType',
        totalVotes: { $sum: 1 },
        positiveVotes: { $sum: { $cond: [{ $eq: ['$value', 1] }, 1, 0] } },
        negativeVotes: { $sum: { $cond: [{ $eq: ['$value', -1] }, 1, 0] } }
      }
    }
  ]);
};

// Static method to get trending votes (most voted on items)
voteSchema.statics.getTrendingVotes = function(targetType, timeRange = '24h', limit = 10) {
  const timeFilter = {};
  if (timeRange === '24h') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (timeRange === '7d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (timeRange === '30d') {
    timeFilter.createdAt = { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  return this.aggregate([
    {
      $match: {
        targetType: targetType,
        ...timeFilter
      }
    },
    {
      $group: {
        _id: '$target',
        totalVotes: { $sum: 1 },
        positiveVotes: { $sum: { $cond: [{ $eq: ['$value', 1] }, 1, 0] } },
        negativeVotes: { $sum: { $cond: [{ $eq: ['$value', -1] }, 1, 0] } }
      }
    },
    {
      $sort: { totalVotes: -1 }
    },
    {
      $limit: limit
    }
  ]);
};

module.exports = mongoose.model('Vote', voteSchema);
