// server/controllers/courseController.js
const Course = require('../models/Course');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

// Set instructor ID for course creation
exports.setInstructorId = (req, res, next) => {
  if (!req.body.instructor) req.body.instructor = req.user.id;
  next();
};

// Factory functions for basic CRUD operations
exports.getAllCourses = factory.getAll(Course);
exports.getCourse = factory.getOne(Course, { path: 'reviews' });
exports.createCourse = factory.createOne(Course);
exports.updateCourse = factory.updateOne(Course);
exports.deleteCourse = factory.deleteOne(Course);

// Additional course-specific controllers
exports.getCourseStats = catchAsync(async (req, res, next) => {
  const stats = await Course.aggregate([
    // Your aggregation pipeline here
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      stats
    }
  });
});