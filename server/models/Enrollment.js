const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Enrollment must belong to a student']
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Enrollment must belong to a course']
  },
  enrolledAt: {
    type: Date,
    default: Date.now()
  },
  completedAt: Date,
  status: {
    type: String,
    enum: ['active', 'completed', 'dropped', 'suspended'],
    default: 'active'
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  currentLesson: {
    type: mongoose.Schema.ObjectId,
    ref: 'Lesson'
  },
  completedLessons: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Lesson'
  }],
  completedAssignments: [{
    assignment: {
      type: mongoose.Schema.ObjectId,
      ref: 'Assignment'
    },
    submittedAt: Date,
    grade: Number,
    feedback: String,
    status: {
      type: String,
      enum: ['submitted', 'graded', 'needs_revision'],
      default: 'submitted'
    }
  }],
  completedQuizzes: [{
    quiz: {
      type: mongoose.Schema.ObjectId,
      ref: 'Quiz'
    },
    score: Number,
    maxScore: Number,
    completedAt: Date,
    attempts: [{
      score: Number,
      answers: [{
        question: mongoose.Schema.ObjectId,
        answer: mongoose.Schema.Types.Mixed,
        isCorrect: Boolean,
        pointsAwarded: Number
      }],
      completedAt: Date
    }]
  }],
  finalGrade: {
    type: Number,
    min: 0,
    max: 100
  },
  certificateIssued: {
    type: Boolean,
    default: false
  },
  certificateId: String,
  lastAccessed: Date,
  accessCount: {
    type: Number,
    default: 0
  },
  notes: [{
    content: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    lesson: {
      type: mongoose.Schema.ObjectId,
      ref: 'Lesson'
    },
    timestamp: Number // For video timestamp if applicable
  }],
  metadata: {
    enrollmentSource: {
      type: String,
      enum: ['self', 'admin', 'batch', 'import'],
      default: 'self'
    },
    enrollmentReference: String, // For batch or import reference
    ipAddress: String,
    userAgent: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });
enrollmentSchema.index({ course: 1, status: 1 });
enrollmentSchema.index({ student: 1, status: 1 });

// Virtual for course details
enrollmentSchema.virtual('courseDetails', {
  ref: 'Course',
  localField: 'course',
  foreignField: '_id',
  justOne: true
});

// Virtual for student details
enrollmentSchema.virtual('studentDetails', {
  ref: 'User',
  localField: 'student',
  foreignField: '_id',
  justOne: true,
  select: 'name email role department'
});

// Calculate progress before saving
enrollmentSchema.pre('save', async function(next) {
  if (this.isModified('completedLessons')) {
    const Course = mongoose.model('Course');
    const course = await Course.findById(this.course).populate('lessons');
    
    if (course) {
      const totalLessons = course.lessons.length;
      const completedCount = this.completedLessons.length;
      this.progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
      
      // Update status to completed if all lessons are done
      if (this.progress === 100) {
        this.status = 'completed';
        this.completedAt = Date.now();
      }
    }
  }
  
  // Update last accessed timestamp
  if (this.isModified('accessCount')) {
    this.lastAccessed = Date.now();
  }
  
  next();
});

// Static method to get course enrollment stats
enrollmentSchema.statics.getEnrollmentStats = async function(courseId) {
  const stats = await this.aggregate([
    {
      $match: { course: mongoose.Types.ObjectId(courseId) }
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        avgProgress: { $avg: '$progress' }
      }
    }
  ]);
  
  return stats;
};

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = Enrollment;
