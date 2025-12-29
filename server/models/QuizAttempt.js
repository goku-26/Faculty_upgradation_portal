// server/models/QuizAttempt.js
const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  questionType: String,
  answer: mongoose.Schema.Types.Mixed,
  isCorrect: Boolean,
  pointsAwarded: Number,
  feedback: String
}, { _id: false });

const quizAttemptSchema = new mongoose.Schema({
  quiz: {
    type: mongoose.Schema.ObjectId,
    ref: 'Quiz',
    required: [true, 'Attempt must belong to a quiz']
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Attempt must belong to a student']
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Attempt must belong to a course']
  },
  attemptNumber: {
    type: Number,
    required: true,
    min: 1
  },
  startedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  timeSpent: Number, // in seconds
  answers: [answerSchema],
  score: {
    type: Number,
    min: 0
  },
  status: {
    type: String,
    enum: ['in_progress', 'submitted', 'graded', 'abandoned'],
    default: 'in_progress'
  },
  isPassed: Boolean,
  gradedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  feedback: String,
  metadata: {
    ipAddress: String,
    userAgent: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
quizAttemptSchema.index({ quiz: 1, student: 1, attemptNumber: 1 }, { unique: true });
quizAttemptSchema.index({ student: 1, status: 1 });

// Calculate score and status before saving
quizAttemptSchema.pre('save', async function(next) {
  if (this.isModified('answers') && this.answers.length > 0) {
    const quiz = await mongoose.model('Quiz').findById(this.quiz);
    
    // Calculate score
    let totalScore = 0;
    let maxPossibleScore = 0;
    
    this.answers.forEach(answer => {
      const question = quiz.questions.id(answer.questionId);
      if (question) {
        maxPossibleScore += question.points || 0;
        
        if (answer.isCorrect) {
          totalScore += answer.pointsAwarded || question.points || 0;
        }
      }
    });
    
    this.score = totalScore;
    
    // Check if passed
    if (quiz.passingScore) {
      const percentage = (totalScore / maxPossibleScore) * 100;
      this.isPassed = percentage >= quiz.passingScore;
    }
    
    // Update status if all questions answered
    if (this.answers.length >= quiz.questions.length) {
      this.status = 'submitted';
      this.completedAt = this.completedAt || Date.now();
      
      // Calculate time spent if available
      if (this.startedAt && this.completedAt) {
        this.timeSpent = Math.round((this.completedAt - this.startedAt) / 1000);
      }
    }
  }
  
  next();
});

const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);

module.exports = QuizAttempt;