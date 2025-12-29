// server/controllers/assignmentController.js
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const factory = require('./handlerFactory');

exports.setCourseInstructor = (req, res, next) => {
  // Set instructor from the logged in user
  if (!req.body.instructor) req.body.instructor = req.user.id;
  next();
};

exports.getAllAssignments = factory.getAll(Assignment);
exports.getAssignment = factory.getOne(Assignment, { path: 'submissions' });
exports.createAssignment = factory.createOne(Assignment);
exports.updateAssignment = factory.updateOne(Assignment);
exports.deleteAssignment = factory.deleteOne(Assignment);

// Get assignments by course
exports.getCourseAssignments = catchAsync(async (req, res, next) => {
  const assignments = await Assignment.find({ course: req.params.courseId });

  res.status(200).json({
    status: 'success',
    results: assignments.length,
    data: {
      assignments
    }
  });
});

// Submit assignment
exports.submitAssignment = catchAsync(async (req, res, next) => {
  // 1) Get assignment and check if it exists and is active
  const assignment = await Assignment.findOne({
    _id: req.params.assignmentId,
    status: 'published'
  });

  if (!assignment) {
    return next(new AppError('No active assignment found with that ID', 404));
  }

  // 2) Check if due date has passed
  if (new Date() > assignment.dueDate && !assignment.settings.allowLateSubmissions) {
    return next(new AppError('The due date for this assignment has passed', 400));
  }

  // 3) Check if max submissions reached
  const submissionCount = await Submission.countDocuments({
    assignment: assignment._id,
    student: req.user.id
  });

  if (submissionCount >= assignment.maxSubmissions) {
    return next(new AppError('Maximum number of submissions reached', 400));
  }

  // 4) Create submission
  const submission = await Submission.create({
    assignment: assignment._id,
    student: req.user.id,
    course: assignment.course,
    submission: req.body.submission,
    submittedAt: Date.now(),
    status: 'submitted'
  });

  res.status(201).json({
    status: 'success',
    data: {
      submission
    }
  });
});

// Grade assignment
exports.gradeAssignment = catchAsync(async (req, res, next) => {
  const submission = await Submission.findByIdAndUpdate(
    req.params.submissionId,
    {
      grade: req.body.grade,
      feedback: req.body.feedback,
      gradedBy: req.user.id,
      gradedAt: Date.now(),
      status: 'graded'
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!submission) {
    return next(new AppError('No submission found with that ID', 404));
  }

  // TODO: Update course progress if needed

  res.status(200).json({
    status: 'success',
    data: {
      submission
    }
  });
});