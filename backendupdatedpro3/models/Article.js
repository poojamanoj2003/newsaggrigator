const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  summary: {
    type: String,
    required: [true, 'Summary is required'],
    trim: true,
    maxlength: [500, 'Summary cannot exceed 500 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid URL'
    }
  },
  source: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Source',
    required: [true, 'Source is required']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'politics',
      'technology',
      'science',
      'health',
      'business',
      'entertainment',
      'sports',
      'world',
      'environment',
      'education',
      'other'
    ]
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'flagged'],
    default: 'pending'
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
  metadata: {
    publishedAt: Date,
    authorName: String,
    sourceName: String,
    wordCount: Number,
    readingTime: Number,
    language: {
      type: String,
      default: 'en'
    }
  },
  statistics: {
    views: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    },
    bookmarks: {
      type: Number,
      default: 0
    },
    totalVotes: {
      type: Number,
      default: 0
    },
    upvotes: {
      type: Number,
      default: 0
    },
    downvotes: {
      type: Number,
      default: 0
    },
    annotationCount: {
      type: Number,
      default: 0
    },
    factCheckScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  factCheck: {
    isFactChecked: {
      type: Boolean,
      default: false
    },
    factCheckScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    factCheckCount: {
      type: Number,
      default: 0
    },
    lastFactCheck: Date
  },
  flags: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['misinformation', 'inappropriate', 'duplicate', 'spam', 'other'],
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
  featured: {
    type: Boolean,
    default: false
  },
  trending: {
    type: Boolean,
    default: false
  },
  isArchived: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for vote ratio
articleSchema.virtual('voteRatio').get(function() {
  if (this.statistics.totalVotes === 0) return 0;
  return (this.statistics.upvotes / this.statistics.totalVotes) * 100;
});

// Virtual for fact check status
articleSchema.virtual('factCheckStatus').get(function() {
  if (this.factCheck.factCheckScore >= 80) return 'Highly Credible';
  if (this.factCheck.factCheckScore >= 60) return 'Credible';
  if (this.factCheck.factCheckScore >= 40) return 'Mixed';
  if (this.factCheck.factCheckScore >= 20) return 'Questionable';
  return 'Not Credible';
});

// Virtual for reading time
articleSchema.virtual('estimatedReadingTime').get(function() {
  if (!this.metadata.wordCount) return null;
  const wordsPerMinute = 200;
  return Math.ceil(this.metadata.wordCount / wordsPerMinute);
});

// Indexes
articleSchema.index({ title: 'text', summary: 'text', content: 'text' });
articleSchema.index({ status: 1, createdAt: -1 });
articleSchema.index({ category: 1, status: 1, createdAt: -1 });
articleSchema.index({ author: 1, createdAt: -1 });
articleSchema.index({ source: 1, createdAt: -1 });
articleSchema.index({ 'statistics.totalVotes': -1 });
articleSchema.index({ 'factCheck.factCheckScore': -1 });
articleSchema.index({ featured: 1, createdAt: -1 });
articleSchema.index({ trending: 1, createdAt: -1 });

// Pre-save middleware to calculate word count and reading time
articleSchema.pre('save', function(next) {
  if (this.isModified('content')) {
    this.metadata.wordCount = this.content.split(/\s+/).length;
    this.metadata.readingTime = Math.ceil(this.metadata.wordCount / 200);
  }
  next();
});

// Method to update fact check score
articleSchema.methods.updateFactCheckScore = function() {
  // This would be calculated based on annotation votes
  // Placeholder implementation
  return this.save();
};

// Method to increment view count
articleSchema.methods.incrementView = function() {
  this.statistics.views += 1;
  return this.save();
};

// Method to add flag
articleSchema.methods.addFlag = function(userId, reason, description) {
  this.flags.push({
    user: userId,
    reason,
    description,
    timestamp: new Date()
  });
  return this.save();
};

// Method to approve article
articleSchema.methods.approve = function(moderatorId, notes = '') {
  this.status = 'approved';
  this.moderation.moderatedBy = moderatorId;
  this.moderation.moderatedAt = new Date();
  this.moderation.moderationNotes = notes;
  return this.save();
};

// Method to reject article
articleSchema.methods.reject = function(moderatorId, reason, notes = '') {
  this.status = 'rejected';
  this.moderation.moderatedBy = moderatorId;
  this.moderation.moderatedAt = new Date();
  this.moderation.rejectionReason = reason;
  this.moderation.moderationNotes = notes;
  return this.save();
};

// Static method to find pending articles
articleSchema.statics.findPending = function() {
  return this.find({ status: 'pending' }).populate('author', 'username');
};

// Static method to find by category
articleSchema.statics.findByCategory = function(category, limit = 20) {
  return this.find({ 
    category, 
    status: 'approved' 
  })
  .sort({ createdAt: -1 })
  .limit(limit)
  .populate('author', 'username')
  .populate('source', 'name domain');
};

// Static method to find trending articles
articleSchema.statics.findTrending = function(limit = 10) {
  return this.find({ 
    status: 'approved',
    trending: true 
  })
  .sort({ 'statistics.views': -1, createdAt: -1 })
  .limit(limit)
  .populate('author', 'username')
  .populate('source', 'name domain');
};

module.exports = mongoose.model('Article', articleSchema);
