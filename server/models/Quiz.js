// server/models/Quiz.js
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionType: {
    type: String,
    enum: ['multiple_choice', 'true_false', 'short_answer', 'essay', 'matching', 'fill_blank'],
    required: true
  },
  question: {
    type: String,
    required: [true, 'Please provide question text']
  },
  points: {
    type: Number,
    required: true,
    min: 0
  },
  options: [{
    text: String,
    isCorrect: Boolean,
    feedback: String
  }],
  correctAnswer: mongoose.Schema.Types.Mixed, // For short answer, essay, etc.
  explanation: String,
  tags: [String],
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard']
  }
}, { _id: false });

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide quiz title'],
    trim: true
  },
  description: String,
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'Quiz must belong to a course']
  },
  module: {
    type: mongoose.Schema.ObjectId,
    ref: 'Module',
    required: [true, 'Quiz must belong to a module']
  },
  instructor: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Quiz must have an instructor']
  },
  questions: [questionSchema],
  timeLimit: {
    type: Number, // in minutes
    default: 30
  },
  passingScore: {
    type: Number,
    default: 70
  },
  maxAttempts: {
    type: Number,
    default: 1
  },
  shuffleQuestions: {
    type: Boolean,
    default: false
  },
  showCorrectAnswers: {
    type: Boolean,
    default: true
  },
  availableFrom: Date,
  availableUntil: Date,
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  settings: {
    showProgress: {
      type: Boolean,
      default: true
    },
    allowNavigation: {
      type: Boolean,
      default: true
    },
    showQuestionNumbers: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
quizSchema.index({ course: 1, module: 1 });
quizSchema.index({ instructor: 1 });
quizSchema.index({ availableFrom: 1, availableUntil: 1 });

// Virtual for quiz attempts
quizSchema.virtual('attempts', {
  ref: 'QuizAttempt',
  foreignField: 'quiz',
  localField: '_id'
});

// Calculate total points
quizSchema.virtual('totalPoints').get(function() {
  return this.questions.reduce((sum, question) => sum + (question.points || 0), 0);
});

const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;