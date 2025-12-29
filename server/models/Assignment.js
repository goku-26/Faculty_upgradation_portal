// server/models/Assignment.js
const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide assignment title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide assignment description']
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Assignment must belong to a course']
  },
  module: {
    type: mongoose.Schema.ObjectId,
    ref: 'Module',
    required: [true, 'Assignment must belong to a module']
  },
  instructor: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Assignment must have an instructor']
  },
  dueDate: {
    type: Date,
    required: [true, 'Please provide due date']
  },
  maxScore: {
    type: Number,
    required: [true, 'Please provide maximum score'],
    min: 0
  },
  submissionType: {
    type: String,
    enum: ['text', 'file', 'both'],
    default: 'text'
  },
  allowedFileTypes: [String],
  maxFileSize: {
    type: Number, // in MB
    default: 10
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'closed'],
    default: 'draft'
  },
  instructions: String,
  resources: [{
    title: String,
    url: String,
    type: String
  }],
  rubric: [{
    criteria: String,
    points: Number,
    description: String
  }],
  isGroupAssignment: {
    type: Boolean,
    default: false
  },
  groupSize: {
    type: Number,
    min: 1,
    validate: {
      validator: function(val) {
        return !this.isGroupAssignment || val > 1;
      },
      message: 'Group size must be greater than 1 for group assignments'
    }
  },
  peerReviewEnabled: {
    type: Boolean,
    default: false
  },
  peerReviewSettings: {
    reviewsPerSubmission: {
      type: Number,
      min: 1,
      default: 3
    },
    deadline: Date,
    criteria: [String]
  },
  plagiarismCheck: {
    type: Boolean,
    default: false
  },
  settings: {
    allowLateSubmissions: {
      type: Boolean,
      default: false
    },
    lateSubmissionPenalty: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    allowResubmissions: {
      type: Boolean,
      default: false
    },
    maxResubmissions: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
assignmentSchema.index({ course: 1, module: 1 });
assignmentSchema.index({ dueDate: 1 });
assignmentSchema.index({ instructor: 1 });

// Virtual for submissions
assignmentSchema.virtual('submissions', {
  ref: 'Submission',
  foreignField: 'assignment',
  localField: '_id'
});

// Update the updatedAt field before saving
assignmentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get assignment stats
assignmentSchema.statics.getAssignmentStats = async function(assignmentId) {
  const stats = await this.aggregate([
    {
      $match: { _id: mongoose.Types.ObjectId(assignmentId) }
    },
    {
      $lookup: {
        from: 'submissions',
        localField: '_id',
        foreignField: 'assignment',
        as: 'submissions'
      }
    },
    {
      $unwind: '$submissions'
    },
    {
      $group: {
        _id: '$_id',
        averageScore: { $avg: '$submissions.grade' },
        submissionsCount: { $sum: 1 },
        onTimeSubmissions: {
          $sum: {
            $cond: [{ $lte: ['$submissions.submittedAt', '$dueDate'] }, 1, 0]
          }
        },
        lateSubmissions: {
          $sum: {
            $cond: [{ $gt: ['$submissions.submittedAt', '$dueDate'] }, 1, 0]
          }
        }
      }
    }
  ]);

  return stats[0] || null;
};

const Assignment = mongoose.model('Assignment', assignmentSchema);

module.exports = Assignment;