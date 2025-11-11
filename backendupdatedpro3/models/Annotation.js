const mongoose = require('mongoose');

const annotationSchema = new mongoose.Schema({
  article: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',
    required: [true, 'Article is required']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },
  type: {
    type: String,
    enum: ['fact_check', 'correction', 'context', 'source_verification'],
    default: 'fact_check'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'flagged'],
    default: 'pending'
  },
  claim: {
    text: {
      type: String,
      required: [true, 'Claim text is required'],
      trim: true,
      maxlength: [1000, 'Claim text cannot exceed 1000 characters']
    },
    highlightedText: {
      type: String,
      required: [true, 'Highlighted text is required'],
      trim: true
    },
    startOffset: Number,
    endOffset: Number
  },
  evidence: {
    sources: [{
      url: {
        type: String,
        required: true,
        validate: {
          validator: function(v) {
            return /^https?:\/\/.+/.test(v);
          },
          message: 'Please provide a valid URL'
        }
      },
      title: String,
      description: String,
      reliability: {
        type: Number,
        min: 0,
        max: 100,
        default: 50
      }
    }],
    summary: {
      type: String,
      required: [true, 'Evidence summary is required'],
      trim: true,
      maxlength: [1000, 'Evidence summary cannot exceed 1000 characters']
    },
    conclusion: {
      type: String,
      enum: ['true', 'false', 'misleading', 'unverified', 'partially_true'],
      required: [true, 'Conclusion is required']
    },
    confidence: {
      type: Number,
      min: 1,
      max: 5,
      required: [true, 'Confidence level is required']
    }
  },
  moderation: {
    moderatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    moderatedAt: Date,
    moderationNotes: String,
    rejectionReason: String
  },
  statistics: {
    totalVotes: {
      type: Number,
      default: 0
    },
    credibleVotes: {
      type: Number,
      default: 0
    },
    notCredibleVotes: {
      type: Number,
      default: 0
    },
    credibilityScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    helpfulVotes: {
      type: Number,
      default: 0
    },
    notHelpfulVotes: {
      type: Number,
      default: 0
    }
  },
  flags: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['inappropriate', 'spam', 'misleading', 'duplicate', 'other'],
      required: true
    },
    description: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending'
    }
  }],
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  isFeatured: {
    type: Boolean,
    default: false
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  parentAnnotation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Annotation'
  },
  replies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Annotation'
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for credibility percentage
annotationSchema.virtual('credibilityPercentage').get(function() {
  if (this.statistics.totalVotes === 0) return 0;
  return (this.statistics.credibleVotes / this.statistics.totalVotes) * 100;
});

// Virtual for helpful percentage
annotationSchema.virtual('helpfulPercentage').get(function() {
  const totalHelpfulVotes = this.statistics.helpfulVotes + this.statistics.notHelpfulVotes;
  if (totalHelpfulVotes === 0) return 0;
  return (this.statistics.helpfulVotes / totalHelpfulVotes) * 100;
});

// Virtual for credibility status
annotationSchema.virtual('credibilityStatus').get(function() {
  if (this.statistics.credibilityScore >= 80) return 'Highly Credible';
  if (this.statistics.credibilityScore >= 60) return 'Credible';
  if (this.statistics.credibilityScore >= 40) return 'Mixed';
  if (this.statistics.credibilityScore >= 20) return 'Questionable';
  return 'Not Credible';
});

// Indexes
annotationSchema.index({ article: 1, createdAt: -1 });
annotationSchema.index({ author: 1, createdAt: -1 });
annotationSchema.index({ status: 1, createdAt: -1 });
annotationSchema.index({ 'statistics.credibilityScore': -1 });
annotationSchema.index({ 'evidence.conclusion': 1 });
annotationSchema.index({ type: 1, status: 1 });
annotationSchema.index({ isFeatured: 1, createdAt: -1 });

// Pre-save middleware to calculate credibility score
annotationSchema.pre('save', function(next) {
  if (this.statistics.totalVotes > 0) {
    this.statistics.credibilityScore = (this.statistics.credibleVotes / this.statistics.totalVotes) * 100;
  }
  next();
});

// Method to add vote
annotationSchema.methods.addVote = function(isCredible, isHelpful = null) {
  this.statistics.totalVotes += 1;
  
  if (isCredible) {
    this.statistics.credibleVotes += 1;
  } else {
    this.statistics.notCredibleVotes += 1;
  }
  
  if (isHelpful !== null) {
    if (isHelpful) {
      this.statistics.helpfulVotes += 1;
    } else {
      this.statistics.notHelpfulVotes += 1;
    }
  }
  
  return this.save();
};

// Method to remove vote
annotationSchema.methods.removeVote = function(isCredible, isHelpful = null) {
  this.statistics.totalVotes = Math.max(0, this.statistics.totalVotes - 1);
  
  if (isCredible) {
    this.statistics.credibleVotes = Math.max(0, this.statistics.credibleVotes - 1);
  } else {
    this.statistics.notCredibleVotes = Math.max(0, this.statistics.notCredibleVotes - 1);
  }
  
  if (isHelpful !== null) {
    if (isHelpful) {
      this.statistics.helpfulVotes = Math.max(0, this.statistics.helpfulVotes - 1);
    } else {
      this.statistics.notHelpfulVotes = Math.max(0, this.statistics.notHelpfulVotes - 1);
    }
  }
  
  return this.save();
};

// Method to add flag
annotationSchema.methods.addFlag = function(userId, reason, description) {
  this.flags.push({
    user: userId,
    reason,
    description,
    timestamp: new Date()
  });
  return this.save();
};

// Method to approve annotation
annotationSchema.methods.approve = function(moderatorId, notes = '') {
  this.status = 'approved';
  this.moderation.moderatedBy = moderatorId;
  this.moderation.moderatedAt = new Date();
  this.moderation.moderationNotes = notes;
  return this.save();
};

// Method to reject annotation
annotationSchema.methods.reject = function(moderatorId, reason, notes = '') {
  this.status = 'rejected';
  this.moderation.moderatedBy = moderatorId;
  this.moderation.moderatedAt = new Date();
  this.moderation.rejectionReason = reason;
  this.moderation.moderationNotes = notes;
  return this.save();
};

// Method to add reply
annotationSchema.methods.addReply = function(replyId) {
  this.replies.push(replyId);
  return this.save();
};

// Static method to find by article
annotationSchema.statics.findByArticle = function(articleId, status = 'approved') {
  return this.find({ 
    article: articleId, 
    status,
    parentAnnotation: { $exists: false }
  })
  .sort({ 'statistics.credibilityScore': -1, createdAt: -1 })
  .populate('author', 'username reputation')
  .populate('replies');
};

// Static method to find pending annotations
annotationSchema.statics.findPending = function() {
  return this.find({ status: 'pending' })
  .populate('author', 'username')
  .populate('article', 'title');
};

// Static method to find by credibility score
annotationSchema.statics.findByCredibility = function(minScore = 60, limit = 20) {
  return this.find({ 
    'statistics.credibilityScore': { $gte: minScore },
    status: 'approved'
  })
  .sort({ 'statistics.credibilityScore': -1, createdAt: -1 })
  .limit(limit)
  .populate('author', 'username reputation')
  .populate('article', 'title category');
};

module.exports = mongoose.model('Annotation', annotationSchema);
