const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  type: {
    type: String,
    enum: ['category', 'keyword', 'source', 'author', 'tag'],
    required: [true, 'Subscription type is required']
  },
  target: {
    type: String,
    required: [true, 'Subscription target is required'],
    trim: true
  },
  targetId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'targetType'
  },
  targetType: {
    type: String,
    enum: ['Source', 'User'],
    required: function() {
      return ['source', 'author'].includes(this.type);
    }
  },
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true
    },
    pushNotifications: {
      type: Boolean,
      default: true
    },
    frequency: {
      type: String,
      enum: ['immediate', 'hourly', 'daily', 'weekly'],
      default: 'daily'
    },
    quietHours: {
      enabled: {
        type: Boolean,
        default: false
      },
      start: {
        type: String,
        default: '22:00'
      },
      end: {
        type: String,
        default: '08:00'
      },
      timezone: {
        type: String,
        default: 'UTC'
      }
    }
  },
  filters: {
    minReliabilityScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    maxReliabilityScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 100
    },
    factCheckStatus: [{
      type: String,
      enum: ['true', 'false', 'misleading', 'unverified', 'partially_true']
    }],
    excludeKeywords: [String],
    includeKeywords: [String]
  },
  statistics: {
    totalNotifications: {
      type: Number,
      default: 0
    },
    lastNotification: Date,
    articlesMatched: {
      type: Number,
      default: 0
    },
    annotationsMatched: {
      type: Number,
      default: 0
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastChecked: {
    type: Date,
    default: Date.now
  },
  notes: String
}, {
  timestamps: true
});

// Compound unique index to prevent duplicate subscriptions
subscriptionSchema.index({ user: 1, type: 1, target: 1 }, { unique: true });

// Indexes for performance
subscriptionSchema.index({ user: 1, isActive: 1 });
subscriptionSchema.index({ type: 1, target: 1, isActive: 1 });
subscriptionSchema.index({ 'preferences.emailNotifications': 1, isActive: 1 });
subscriptionSchema.index({ 'preferences.pushNotifications': 1, isActive: 1 });

// Virtual for subscription description
subscriptionSchema.virtual('description').get(function() {
  switch (this.type) {
    case 'category':
      return `Category: ${this.target}`;
    case 'keyword':
      return `Keyword: ${this.target}`;
    case 'source':
      return `Source: ${this.target}`;
    case 'author':
      return `Author: ${this.target}`;
    case 'tag':
      return `Tag: ${this.target}`;
    default:
      return `Subscription: ${this.target}`;
  }
});

// Method to check if notification should be sent
subscriptionSchema.methods.shouldSendNotification = function() {
  if (!this.isActive) return false;
  
  // Check quiet hours
  if (this.preferences.quietHours.enabled) {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    const start = this.preferences.quietHours.start;
    const end = this.preferences.quietHours.end;
    
    if (start <= end) {
      // Same day range (e.g., 08:00 to 22:00)
      if (currentTime >= start && currentTime <= end) {
        return false;
      }
    } else {
      // Overnight range (e.g., 22:00 to 08:00)
      if (currentTime >= start || currentTime <= end) {
        return false;
      }
    }
  }
  
  return true;
};

// Method to increment notification count
subscriptionSchema.methods.incrementNotification = function() {
  this.statistics.totalNotifications += 1;
  this.statistics.lastNotification = new Date();
  return this.save();
};

// Method to update match statistics
subscriptionSchema.methods.updateMatchStats = function(articleCount = 0, annotationCount = 0) {
  this.statistics.articlesMatched += articleCount;
  this.statistics.annotationsMatched += annotationCount;
  this.lastChecked = new Date();
  return this.save();
};

// Method to toggle active status
subscriptionSchema.methods.toggleActive = function() {
  this.isActive = !this.isActive;
  return this.save();
};

// Method to update preferences
subscriptionSchema.methods.updatePreferences = function(newPreferences) {
  Object.assign(this.preferences, newPreferences);
  return this.save();
};

// Method to update filters
subscriptionSchema.methods.updateFilters = function(newFilters) {
  Object.assign(this.filters, newFilters);
  return this.save();
};

// Static method to find active subscriptions for a user
subscriptionSchema.statics.findActiveByUser = function(userId) {
  return this.find({ user: userId, isActive: true })
    .populate('targetId', 'name username');
};

// Static method to find subscriptions by type and target
subscriptionSchema.statics.findByTypeAndTarget = function(type, target, isActive = true) {
  return this.find({ type, target, isActive });
};

// Static method to find subscriptions that match criteria
subscriptionSchema.statics.findMatchingSubscriptions = function(criteria) {
  const query = { isActive: true };
  
  if (criteria.category) {
    query.$or = [
      { type: 'category', target: criteria.category },
      { type: 'tag', target: { $in: criteria.tags || [] } }
    ];
  }
  
  if (criteria.keywords && criteria.keywords.length > 0) {
    query.$or = query.$or || [];
    query.$or.push({ type: 'keyword', target: { $in: criteria.keywords } });
  }
  
  if (criteria.source) {
    query.$or = query.$or || [];
    query.$or.push({ type: 'source', target: criteria.source });
  }
  
  if (criteria.author) {
    query.$or = query.$or || [];
    query.$or.push({ type: 'author', target: criteria.author });
  }
  
  return this.find(query).populate('user', 'username email preferences');
};

// Static method to get subscription statistics
subscriptionSchema.statics.getSubscriptionStats = function(userId) {
  return this.aggregate([
    {
      $match: { user: mongoose.Types.ObjectId(userId) }
    },
    {
      $group: {
        _id: '$type',
        count: { $sum: 1 },
        activeCount: { $sum: { $cond: ['$isActive', 1, 0] } },
        totalNotifications: { $sum: '$statistics.totalNotifications' }
      }
    }
  ]);
};

// Static method to find subscriptions needing notification
subscriptionSchema.statics.findForNotification = function() {
  return this.find({
    isActive: true,
    $or: [
      { 'preferences.emailNotifications': true },
      { 'preferences.pushNotifications': true }
    ]
  }).populate('user', 'username email preferences');
};

module.exports = mongoose.model('Subscription', subscriptionSchema);
