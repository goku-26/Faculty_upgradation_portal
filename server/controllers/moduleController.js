// server/controllers/moduleController.js
const Module = require('../models/Module');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

exports.setCourseId = (req, res, next) => {
  // Allow nested routes
  if (!req.body.course) req.body.course = req.params.courseId;
  next();
};

exports.getAllModules = factory.getAll(Module);
exports.getModule = factory.getOne(Module);
exports.createModule = factory.createOne(Module);
exports.updateModule = factory.updateOne(Module);
exports.deleteModule = factory.deleteOne(Module);

// Get modules by course
exports.getCourseModules = catchAsync(async (req, res, next) => {
  const modules = await Module.find({ course: req.params.courseId }).sort(
    'order'
  );

  res.status(200).json({
    status: 'success',
    results: modules.length,
    data: {
      modules
    }
  });
});