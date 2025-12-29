// server/models/Notification.js
const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Notification must belong to a user']
  },
  title: {
    type: String,
    required: [true, 'Please provide a notification title'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Please provide a notification message']
  },
  type: {
    type: String,
    enum: ['info', 'success', 'warning', 'error', 'announcement'],
    default: 'info'
  },
  read: {
    type: Boolean,
    default: false
  },
  action: {
    type: {
      type: String,
      enum: ['url', 'route', 'none'],
      default: 'none'
    },
    value: String
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
notificationSchema.index({ user: 1, read: 1 });
notificationSchema.index({ createdAt: -1 });

// Pre-save hook to ensure user exists
notificationSchema.pre('save', async function(next) {
  if (!this.isNew) return next();
  
  const User = mongoose.model('User');
  const userExists = await User.exists({ _id: this.user });
  
  if (!userExists) {
    return next(new Error('User does not exist'));
  }
  
  next();
});

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;