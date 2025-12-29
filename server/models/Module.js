const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'A module must have a title'],
    trim: true,
    maxlength: [100, 'Module title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Module must belong to a course']
  },
  order: {
    type: Number,
    required: [true, 'Module must have an order number']
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  resources: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Resource'
  }],
  assignments: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Assignment'
  }],
  quizzes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Quiz'
  }],
  createdAt: {
    type: Date,
    default: Date.now()
  },
  updatedAt: {
    type: Date,
    default: Date.now()
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
moduleSchema.index({ course: 1, order: 1 });

// Virtual for lessons
moduleSchema.virtual('lessons', {
  ref: 'Lesson',
  foreignField: 'module',
  localField: '_id'
});

// Update the updatedAt field before saving
moduleSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Module = mongoose.model('Module', moduleSchema);

module.exports = Module;
