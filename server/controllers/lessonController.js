// server/controllers/lessonController.js
const Lesson = require('../models/Lesson');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

exports.setModuleId = (req, res, next) => {
  // Allow nested routes
  if (!req.body.module) req.body.module = req.params.moduleId;
  if (!req.body.course) req.body.course = req.params.courseId;
  next();
};

exports.getAllLessons = factory.getAll(Lesson);
exports.getLesson = factory.getOne(Lesson);
exports.createLesson = factory.createOne(Lesson);
exports.updateLesson = factory.updateOne(Lesson);
exports.deleteLesson = factory.deleteOne(Lesson);

// Get lessons by module
exports.getModuleLessons = catchAsync(async (req, res, next) => {
  const lessons = await Lesson.find({ module: req.params.moduleId }).sort(
    'order'
  );

  res.status(200).json({
    status: 'success',
    results: lessons.length,
    data: {
      lessons
    }
  });
});

// Complete lesson for user
exports.completeLesson = catchAsync(async (req, res, next) => {
  // 1) Get lesson and check if it exists
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    return next(new AppError('No lesson found with that ID', 404));
  }

  // 2) Update user's progress
  const enrollment = await Enrollment.findOneAndUpdate(
    {
      student: req.user.id,
      course: lesson.course,
      completedLessons: { $ne: req.params.id }
    },
    {
      $addToSet: { completedLessons: req.params.id },
      $set: { currentLesson: req.params.id },
      $inc: { progress: 1 }
    },
    { new: true, runValidators: true }
  );

  if (!enrollment) {
    return next(new AppError('Enrollment not found or already completed', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      enrollment
    }
  });
});