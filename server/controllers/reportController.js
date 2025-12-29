const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock reports data - replace with actual database model
const mockReports = [
  {
    id: 1,
    userId: 'teacher123',
    title: 'Q3 2023 Performance Report',
    type: 'quarterly',
    period: '2023-Q3',
    status: 'submitted',
    submittedDate: '2023-10-15',
    reviewedBy: 'Department Head',
    reviewDate: '2023-10-20',
    courses: ['Advanced Web Development', 'Machine Learning Basics'],
    metrics: {
      student_progress: 85,
      teaching_effectiveness: 92,
      engagement: 88,
      innovation_hours: 12
    },
    achievements: 'Implemented flipped classroom methodology resulting in 20% improvement in student engagement',
    challenges: 'Time management between course preparation and research activities',
    improvements: 'Better time allocation and use of automated grading tools',
    goals: 'Develop new assessment strategies for practical skills evaluation',
    additional_notes: 'Overall positive quarter with room for improvement in assessment methods',
    isDraft: false,
    createdAt: '2023-10-15T10:30:00Z',
    updatedAt: '2023-10-15T10:30:00Z'
  },
  {
    id: 2,
    userId: 'teacher123',
    title: 'Monthly Report - October 2023',
    type: 'monthly',
    period: '2023-10',
    status: 'draft',
    submittedDate: null,
    reviewedBy: null,
    reviewDate: null,
    courses: ['Data Structures & Algorithms'],
    metrics: {
      student_progress: 78,
      teaching_effectiveness: 85,
      engagement: 80,
      innovation_hours: 8
    },
    achievements: 'Successfully introduced peer review system',
    challenges: 'Student participation in online discussions',
    improvements: 'More interactive discussion prompts',
    goals: 'Increase student engagement by 15%',
    additional_notes: 'Focus on improving online participation',
    isDraft: true,
    createdAt: '2023-11-01T09:00:00Z',
    updatedAt: '2023-11-01T09:00:00Z'
  }
];

exports.submitReport = catchAsync(async (req, res, next) => {
  const reportData = {
    userId: req.user.id,
    ...req.body,
    status: req.body.isDraft ? 'draft' : 'submitted',
    submittedDate: req.body.isDraft ? null : new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // Create new report
  const newReport = {
    id: Date.now(),
    ...reportData
  };

  // In a real implementation, save to database
  mockReports.push(newReport);

  res.status(201).json({
    status: 'success',
    message: req.body.isDraft ? 'Report saved as draft' : 'Report submitted successfully',
    data: {
      report: newReport
    }
  });
});

exports.getReports = catchAsync(async (req, res, next) => {
  const userReports = mockReports.filter(report => report.userId === req.user.id);

  // Sort by creation date (newest first)
  userReports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.status(200).json({
    status: 'success',
    results: userReports.length,
    data: {
      reports: userReports
    }
  });
});

exports.getReport = catchAsync(async (req, res, next) => {
  const report = mockReports.find(report => 
    report.id === parseInt(req.params.id) && report.userId === req.user.id
  );

  if (!report) {
    return next(new AppError('Report not found or you do not have permission', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      report
    }
  });
});

exports.updateReport = catchAsync(async (req, res, next) => {
  const reportIndex = mockReports.findIndex(report => 
    report.id === parseInt(req.params.id) && report.userId === req.user.id
  );

  if (reportIndex === -1) {
    return next(new AppError('Report not found or you do not have permission', 404));
  }

  // Update the report
  const updatedReport = { 
    ...mockReports[reportIndex], 
    ...req.body, 
    updatedAt: new Date() 
  };

  // If submitting from draft, update status and submitted date
  if (mockReports[reportIndex].isDraft && req.body.isDraft === false) {
    updatedReport.status = 'submitted';
    updatedReport.submittedDate = new Date();
  }

  mockReports[reportIndex] = updatedReport;

  res.status(200).json({
    status: 'success',
    message: 'Report updated successfully',
    data: {
      report: updatedReport
    }
  });
});

exports.deleteReport = catchAsync(async (req, res, next) => {
  const reportIndex = mockReports.findIndex(report => 
    report.id === parseInt(req.params.id) && report.userId === req.user.id
  );

  if (reportIndex === -1) {
    return next(new AppError('Report not found or you do not have permission', 404));
  }

  // Only allow deletion of draft reports
  if (mockReports[reportIndex].status !== 'draft') {
    return next(new AppError('Cannot delete submitted reports', 400));
  }

  mockReports.splice(reportIndex, 1);

  res.status(204).json({
    status: 'success',
    message: 'Report deleted successfully'
  });
});
