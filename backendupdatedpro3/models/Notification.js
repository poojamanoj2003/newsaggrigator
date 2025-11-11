const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  type: {
    type: String,
    enum: [
      'article_submitted',
      'article_approved',
      'article_rejected',
      'annotation_added',
      'annotation_voted',
      'fact_check_completed',
      'source_verified',
      'reputation_changed',
      'subscription_match',
      'admin_action',
      'system_alert',
      'other'
    ],
    required: [true, 'Notification type is required']
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },
  status: {
    type: String,
    enum: ['unread', 'read', 'archived'],
    default: 'unread'
  },
  data: {
    // Flexible data object for different notification types
    articleId: mongoose.Schema.Types.ObjectId,
    annotationId: mongoose.Schema.Types.ObjectId,
    sourceId: mongoose.Schema.Types.ObjectId,
    userId: mongoose.Schema.Types.ObjectId,
    actionUrl: String,
    metadata: mongoose.Schema.Types.Mixed
  },
  delivery: {
    email: {
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      error: String
    },
    push: {
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      error: String
    },
    inApp: {
      type: Boolean,
      default: true
    }
  },
  readAt: Date,
  archivedAt: Date,
  expiresAt: Date,
  tags: [String],
  category: {
    type: String,
    enum: [
      'content',
      'social',
      'system',
      'security',
      'subscription',
      'moderation',
      'other'
    ],
    default: 'other'
  }
}, {
  timestamps: true
});

// Indexes for performance
notificationSchema.index({ user: 1, status: 1, createdAt: -1 });
notificationSchema.index({ user: 1, type: 1, createdAt: -1 });
notificationSchema.index({ user: 1, priority: 1, createdAt: -1 });
notificationSchema.index({ status: 1, createdAt: -1 });
notificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
notificationSchema.index({ 'delivery.email.sent': 1, createdAt: -1 });
notificationSchema.index({ 'delivery.push.sent': 1, createdAt: -1 });

// Virtual for notification age
notificationSchema.virtual('age').get(function() {
  const now = new Date();
  const diff = now - this.createdAt;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
});

// Virtual for notification urgency
notificationSchema.virtual('isUrgent').get(function() {
  return this.priority === 'urgent' || this.priority === 'high';
});

// Virtual for notification expiration status
notificationSchema.virtual('isExpired').get(function() {
  if (!this.expiresAt) return false;
  return new Date() > this.expiresAt;
});

// Pre-save middleware to set default expiration
notificationSchema.pre('save', function(next) {
  if (!this.expiresAt) {
    // Set default expiration to 30 days for most notifications
    const defaultExpiration = new Date();
    defaultExpiration.setDate(defaultExpiration.getDate() + 30);
    this.expiresAt = defaultExpiration;
  }
  next();
});

// Method to mark as read
notificationSchema.methods.markAsRead = function() {
  this.status = 'read';
  this.readAt = new Date();
  return this.save();
};

// Method to mark as unread
notificationSchema.methods.markAsUnread = function() {
  this.status = 'unread';
  this.readAt = undefined;
  return this.save();
};

// Method to archive notification
notificationSchema.methods.archive = function() {
  this.status = 'archived';
  this.archivedAt = new Date();
  return this.save();
};

// Method to mark email as sent
notificationSchema.methods.markEmailSent = function(error = null) {
  this.delivery.email.sent = true;
  this.delivery.email.sentAt = new Date();
  if (error) this.delivery.email.error = error;
  return this.save();
};

// Method to mark push notification as sent
notificationSchema.methods.markPushSent = function(error = null) {
  this.delivery.push.sent = true;
  this.delivery.push.sentAt = new Date();
  if (error) this.delivery.push.error = error;
  return this.save();
};

// Method to update data
notificationSchema.methods.updateData = function(newData) {
  Object.assign(this.data, newData);
  return this.save();
};

// Method to add tags
notificationSchema.methods.addTags = function(tags) {
  if (Array.isArray(tags)) {
    this.tags.push(...tags);
  } else {
    this.tags.push(tags);
  }
  // Remove duplicates
  this.tags = [...new Set(this.tags)];
  return this.save();
};

// Static method to create notification
notificationSchema.statics.createNotification = function(userId, type, title, message, options = {}) {
  const notification = new this({
    user: userId,
    type,
    title,
    message,
    priority: options.priority || 'normal',
    data: options.data || {},
    tags: options.tags || [],
    category: options.category || 'other',
    expiresAt: options.expiresAt || null
  });
  
  return notification.save();
};

// Static method to find unread notifications for user
notificationSchema.statics.findUnreadByUser = function(userId, limit = 50) {
  return this.find({ 
    user: userId, 
    status: 'unread' 
  })
  .sort({ priority: -1, createdAt: -1 })
  .limit(limit);
};

// Static method to find notifications by type
notificationSchema.statics.findByType = function(userId, type, limit = 20) {
  return this.find({ 
    user: userId, 
    type: type 
  })
  .sort({ createdAt: -1 })
  .limit(limit);
};

// Static method to find urgent notifications
notificationSchema.statics.findUrgentByUser = function(userId) {
  return this.find({ 
    user: userId, 
    priority: { $in: ['high', 'urgent'] },
    status: 'unread'
  })
  .sort({ priority: -1, createdAt: -1 });
};

// Static method to get notification statistics
notificationSchema.statics.getNotificationStats = function(userId) {
  return this.aggregate([
    {
      $match: { user: mongoose.Types.ObjectId(userId) }
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
};

// Static method to find notifications for email delivery
notificationSchema.statics.findForEmailDelivery = function() {
  return this.find({
    'delivery.email.sent': false,
    status: 'unread',
    expiresAt: { $gt: new Date() }
  }).populate('user', 'email preferences.emailNotifications');
};

// Static method to find notifications for push delivery
notificationSchema.statics.findForPushDelivery = function() {
  return this.find({
    'delivery.push.sent': false,
    status: 'unread',
    expiresAt: { $gt: new Date() }
  }).populate('user', 'preferences.pushNotifications');
};

// Static method to clean expired notifications
notificationSchema.statics.cleanExpired = function() {
  return this.deleteMany({
    expiresAt: { $lt: new Date() }
  });
};

// Static method to mark all notifications as read
notificationSchema.statics.markAllAsRead = function(userId) {
  return this.updateMany(
    { user: userId, status: 'unread' },
    { 
      $set: { 
        status: 'read', 
        readAt: new Date() 
      } 
    }
  );
};

module.exports = mongoose.model('Notification', notificationSchema);
