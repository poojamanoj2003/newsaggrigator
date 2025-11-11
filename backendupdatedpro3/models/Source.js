const mongoose = require('mongoose');

const sourceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Source name is required'],
    trim: true,
    maxlength: [100, 'Source name cannot exceed 100 characters']
  },
  domain: {
    type: String,
    required: [true, 'Domain is required'],
    unique: true,
    trim: true,
    lowercase: true,
    validate: {
      validator: function(v) {
        return /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/.test(v);
      },
      message: 'Please provide a valid domain'
    }
  },
  url: {
    type: String,
    required: [true, 'Source URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid URL'
    }
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  type: {
    type: String,
    enum: ['news', 'blog', 'government', 'academic', 'fact_check', 'social_media', 'other'],
    default: 'news'
  },
  category: {
    type: String,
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
      'general',
      'other'
    ],
    default: 'general'
  },
  location: {
    country: String,
    region: String,
    city: String
  },
  contact: {
    email: String,
    phone: String,
    address: String
  },
  socialMedia: {
    twitter: String,
    facebook: String,
    linkedin: String,
    instagram: String
  },
  reliability: {
    score: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },
    factors: {
      factCheckAccuracy: {
        type: Number,
        default: 50,
        min: 0,
        max: 100
      },
      sourceTransparency: {
        type: Number,
        default: 50,
        min: 0,
        max: 100
      },
      editorialStandards: {
        type: Number,
        default: 50,
        min: 0,
        max: 100
      },
      biasRating: {
        type: Number,
        default: 50,
        min: 0,
        max: 100
      },
      citationQuality: {
        type: Number,
        default: 50,
        min: 0,
        max: 100
      }
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    },
    updateFrequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'quarterly', 'yearly'],
      default: 'monthly'
    }
  },
  verification: {
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date,
    verificationNotes: String
  },
  statistics: {
    totalArticles: {
      type: Number,
      default: 0
    },
    approvedArticles: {
      type: Number,
      default: 0
    },
    rejectedArticles: {
      type: Number,
      default: 0
    },
    totalAnnotations: {
      type: Number,
      default: 0
    },
    averageFactCheckScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    userRating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
      },
      count: {
        type: Number,
        default: 0
      }
    }
  },
  flags: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['misinformation', 'bias', 'poor_quality', 'spam', 'other'],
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
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  notes: String
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for reliability status
sourceSchema.virtual('reliabilityStatus').get(function() {
  if (this.reliability.score >= 80) return 'Highly Reliable';
  if (this.reliability.score >= 60) return 'Reliable';
  if (this.reliability.score >= 40) return 'Mixed';
  if (this.reliability.score >= 20) return 'Questionable';
  return 'Not Reliable';
});

// Virtual for bias description
sourceSchema.virtual('biasDescription').get(function() {
  const bias = this.reliability.factors.biasRating;
  if (bias >= 80) return 'Strong Right Bias';
  if (bias >= 60) return 'Moderate Right Bias';
  if (bias >= 40) return 'Center/Neutral';
  if (bias >= 20) return 'Moderate Left Bias';
  return 'Strong Left Bias';
});

// Indexes
sourceSchema.index({ domain: 1 });
sourceSchema.index({ name: 'text', description: 'text' });
sourceSchema.index({ 'reliability.score': -1 });
sourceSchema.index({ category: 1, 'reliability.score': -1 });
sourceSchema.index({ type: 1, 'reliability.score': -1 });
sourceSchema.index({ isVerified: 1, 'reliability.score': -1 });
sourceSchema.index({ isFeatured: 1, 'reliability.score': -1 });

// Pre-save middleware to calculate overall reliability score
sourceSchema.pre('save', function(next) {
  if (this.isModified('reliability.factors')) {
    const factors = this.reliability.factors;
    const scores = [
      factors.factCheckAccuracy,
      factors.sourceTransparency,
      factors.editorialStandards,
      factors.biasRating,
      factors.citationQuality
    ];
    
    this.reliability.score = Math.round(
      scores.reduce((sum, score) => sum + score, 0) / scores.length
    );
    
    this.reliability.lastUpdated = new Date();
  }
  next();
});

// Method to update reliability factors
sourceSchema.methods.updateReliabilityFactors = function(factors) {
  Object.assign(this.reliability.factors, factors);
  return this.save();
};

// Method to add flag
sourceSchema.methods.addFlag = function(userId, reason, description) {
  this.flags.push({
    user: userId,
    reason,
    description,
    timestamp: new Date()
  });
  return this.save();
};

// Method to verify source
sourceSchema.methods.verify = function(verifierId, notes = '') {
  this.verification.isVerified = true;
  this.verification.verifiedBy = verifierId;
  this.verification.verifiedAt = new Date();
  this.verification.verificationNotes = notes;
  return this.save();
};

// Method to update statistics
sourceSchema.methods.updateStatistics = function() {
  // This would be called when articles/annotations are added/removed
  // Placeholder implementation
  return this.save();
};

// Static method to find by reliability score
sourceSchema.statics.findByReliability = function(minScore = 60, limit = 20) {
  return this.find({ 
    'reliability.score': { $gte: minScore },
    isActive: true
  })
  .sort({ 'reliability.score': -1, name: 1 })
  .limit(limit);
};

// Static method to find by category
sourceSchema.statics.findByCategory = function(category, limit = 20) {
  return this.find({ 
    category,
    isActive: true
  })
  .sort({ 'reliability.score': -1, name: 1 })
  .limit(limit);
};

// Static method to find verified sources
sourceSchema.statics.findVerified = function(limit = 20) {
  return this.find({ 
    'verification.isVerified': true,
    isActive: true
  })
  .sort({ 'reliability.score': -1, name: 1 })
  .limit(limit);
};

// Static method to find trending sources
sourceSchema.statics.findTrending = function(timeRange = '7d', limit = 10) {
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
        isActive: true,
        ...timeFilter
      }
    },
    {
      $sort: { 'statistics.totalArticles': -1, 'reliability.score': -1 }
    },
    {
      $limit: limit
    }
  ]);
};

module.exports = mongoose.model('Source', sourceSchema);
