// server/controllers/quizController.js
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

exports.setCourseInstructor = (req, res, next) => {
  // Set instructor from the logged in user
  if (!req.body.instructor) req.body.instructor = req.user.id;
  next();
};

exports.getAllQuizzes = factory.getAll(Quiz);
exports.getQuiz = factory.getOne(Quiz, { path: 'questions' });
exports.createQuiz = factory.createOne(Quiz);
exports.updateQuiz = factory.updateOne(Quiz);
exports.deleteQuiz = factory.deleteOne(Quiz);

// Start quiz attempt
exports.startQuizAttempt = catchAsync(async (req, res, next) => {
  // 1) Get quiz and check if it exists and is active
  const quiz = await Quiz.findOne({
    _id: req.params.quizId,
    status: 'published',
    $or: [
      { availableFrom: { $lte: Date.now() } },
      { availableFrom: { $exists: false } }
    ],
    $or: [
      { availableUntil: { $gte: Date.now() } },
      { availableUntil: { $exists: false } }
    ]
  });

  if (!quiz) {
    return next(new AppError('No active quiz found with that ID', 404));
  }

  // 2) Check if max attempts reached
  const attemptCount = await QuizAttempt.countDocuments({
    quiz: quiz._id,
    student: req.user.id
  });

  if (attemptCount >= quiz.maxAttempts) {
    return next(new AppError('Maximum number of attempts reached', 400));
  }

  // 3) Create new attempt
  const attempt = await QuizAttempt.create({
    quiz: quiz._id,
    student: req.user.id,
    course: quiz.course,
    attemptNumber: attemptCount + 1,
    startedAt: Date.now(),
    status: 'in_progress'
  });

  // 4) Return quiz questions (without answers)
  const quizWithoutAnswers = { ...quiz.toObject() };
  quizWithoutAnswers.questions = quizWithoutAnswers.questions.map(question => {
    const { correctAnswer, ...questionWithoutAnswer } = question;
    return questionWithoutAnswer;
  });

  res.status(200).json({
    status: 'success',
    data: {
      quiz: quizWithoutAnswers,
      attempt
    }
  });
});

// Submit quiz attempt
exports.submitQuizAttempt = catchAsync(async (req, res, next) => {
  // 1) Get attempt and check if it exists and is in progress
  const attempt = await QuizAttempt.findOne({
    _id: req.params.attemptId,
    student: req.user.id,
    status: 'in_progress'
  });

  if (!attempt) {
    return next(new AppError('No active quiz attempt found', 404));
  }

  // 2) Get quiz
  const quiz = await Quiz.findById(attempt.quiz);
  if (!quiz) {
    return next(new AppError('No quiz found for this attempt', 404));
  }

  // 3) Calculate score
  let score = 0;
  const answers = req.body.answers || [];
  
  const gradedAnswers = answers.map(answer => {
    const question = quiz.questions.id(answer.questionId);
    if (!question) return null;

    let isCorrect = false;
    let pointsAwarded = 0;

    if (question.questionType === 'multiple_choice' || question.questionType === 'true_false') {
      isCorrect = question.correctAnswer === answer.answer;
      pointsAwarded = isCorrect ? question.points : 0;
      score += pointsAwarded;
    }
    // Add more question type handling as needed

    return {
      questionId: answer.questionId,
      questionType: question.questionType,
      answer: answer.answer,
      isCorrect,
      pointsAwarded
    };
  }).filter(Boolean);

  // 4) Update attempt
  attempt.answers = gradedAnswers;
  attempt.score = score;
  attempt.status = 'submitted';
  attempt.completedAt = Date.now();
  attempt.timeSpent = Math.floor((attempt.completedAt - attempt.startedAt) / 1000);
  await attempt.save();

  // 5) Update course progress if needed
  // TODO: Implement progress update logic

  res.status(200).json({
    status: 'success',
    data: {
      attempt
    }
  });
});

// Get quiz results
exports.getQuizResults = catchAsync(async (req, res, next) => {
  const attempt = await QuizAttempt.findOne({
    _id: req.params.attemptId,
    $or: [
      { student: req.user.id },
      { 'quiz.instructor': req.user.id }
    ]
  }).populate('quiz');

  if (!attempt) {
    return next(new AppError('No quiz attempt found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      attempt
    }
  });
});