// server/models/Submission.js
const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  assignment: {
    type: mongoose.Schema.ObjectId,
    ref: 'Assignment',
    required: [true, 'Submission must belong to an assignment']
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Submission must belong to a student']
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Submission must belong to a course']
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  text: String,
  files: [{
    filename: String,
    path: String,
    size: Number,
    mimetype: String
  }],
  grade: {
    type: Number,
    min: 0
  },
  feedback: String,
  gradedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  gradedAt: Date,
  status: {
    type: String,
    enum: ['submitted', 'graded', 'needs_revision', 'late'],
    default: 'submitted'
  },
  isDraft: {
    type: Boolean,
    default: false
  },
  submissionNumber: {
    type: Number,
    default: 1
  },
  rubricScores: [{
    criteria: String,
    score: Number,
    feedback: String
  }],
  comments: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    text: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    isInstructorComment: Boolean
  }],
  metadata: {
    ipAddress: String,
    userAgent: String,
    submissionMethod: {
      type: String,
      enum: ['web', 'api', 'mobile'],
      default: 'web'
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
submissionSchema.index({ assignment: 1, student: 1, submissionNumber: 1 }, { unique: true });
submissionSchema.index({ student: 1, course: 1 });

// Virtual for student details
submissionSchema.virtual('studentDetails', {
  ref: 'User',
  localField: 'student',
  foreignField: '_id',
  justOne: true
});

// Virtual for assignment details
submissionSchema.virtual('assignmentDetails', {
  ref: 'Assignment',
  localField: 'assignment',
  foreignField: '_id',
  justOne: true
});

// Check if submission is late
submissionSchema.pre('save', async function(next) {
  if (this.isNew) {
    const assignment = await mongoose.model('Assignment').findById(this.assignment);
    if (assignment && this.submittedAt > assignment.dueDate) {
      this.status = 'late';
    }
    
    // Set submission number
    const count = await this.constructor.countDocuments({
      assignment: this.assignment,
      student: this.student
    });
    this.submissionNumber = count + 1;
  }
  next();
});

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;