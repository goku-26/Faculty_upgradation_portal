// server/controllers/enrollmentController.js
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

exports.setCourseUserIds = (req, res, next) => {
  // Allow nested routes
  if (!req.body.course) req.body.course = req.params.courseId;
  if (!req.body.student) req.body.student = req.user.id;
  next();
};

exports.getAllEnrollments = factory.getAll(Enrollment);
exports.getEnrollment = factory.getOne(Enrollment);
exports.createEnrollment = factory.createOne(Enrollment);
exports.updateEnrollment = factory.updateOne(Enrollment);
exports.deleteEnrollment = factory.deleteOne(Enrollment);

// Get user enrollments
exports.getMyEnrollments = catchAsync(async (req, res, next) => {
  const enrollments = await Enrollment.find({ student: req.user.id })
    .populate('course')
    .populate('currentLesson');

  res.status(200).json({
    status: 'success',
    results: enrollments.length,
    data: {
      enrollments
    }
  });
});

// Complete course
exports.completeCourse = catchAsync(async (req, res, next) => {
  const enrollment = await Enrollment.findOneAndUpdate(
    {
      student: req.user.id,
      course: req.params.courseId,
      status: 'active'
    },
    {
      status: 'completed',
      completedAt: Date.now()
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!enrollment) {
    return next(new AppError('No active enrollment found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      enrollment
    }
  });
});