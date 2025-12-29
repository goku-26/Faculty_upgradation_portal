const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock trial log data - replace with actual database model
const mockTrialLogs = [
  {
    id: 1,
    user: 'teacher123',
    title: 'Flipped Classroom Experiment',
    description: 'Tried implementing flipped classroom for Data Structures but students struggled with pre-class preparation',
    category: 'teaching_method',
    outcome: 'partial_success',
    lessons: 'Need better pre-class materials and clearer instructions',
    date: '2023-11-15',
    tags: ['flipped-classroom', 'data-structures', 'preparation'],
    isPrivate: true,
    createdAt: '2023-11-15T10:30:00Z'
  },
  {
    id: 2,
    user: 'teacher123',
    title: 'Peer Review System Issues',
    description: 'Implemented peer review for programming assignments but faced quality inconsistency issues',
    category: 'assessment',
    outcome: 'failure',
    lessons: 'Students need detailed rubrics and training for effective peer review',
    date: '2023-10-28',
    tags: ['peer-review', 'assessment', 'rubrics'],
    isPrivate: true,
    createdAt: '2023-10-28T14:20:00Z'
  }
];

exports.createTrialLog = catchAsync(async (req, res, next) => {
  const { title, description, category, outcome, lessons, isPrivate, tags } = req.body;

  const newTrialLog = {
    id: Date.now(),
    user: req.user.id,
    title,
    description,
    category,
    outcome,
    lessons,
    isPrivate: isPrivate !== undefined ? isPrivate : true,
    tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
    date: new Date(),
    createdAt: new Date()
  };

  // In a real implementation, save to database
  mockTrialLogs.push(newTrialLog);

  res.status(201).json({
    status: 'success',
    message: 'Trial log created successfully',
    data: {
      trialLog: newTrialLog
    }
  });
});

exports.getTrialLogs = catchAsync(async (req, res, next) => {
  const userLogs = mockTrialLogs.filter(log => log.user === req.user.id);

  res.status(200).json({
    status: 'success',
    results: userLogs.length,
    data: {
      trialLogs: userLogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  });
});

exports.updateTrialLog = catchAsync(async (req, res, next) => {
  const logIndex = mockTrialLogs.findIndex(log => 
    log.id === parseInt(req.params.id) && log.user === req.user.id
  );

  if (logIndex === -1) {
    return next(new AppError('Trial log not found or you do not have permission', 404));
  }

  // Update the log
  const updatedLog = { ...mockTrialLogs[logIndex], ...req.body, updatedAt: new Date() };
  mockTrialLogs[logIndex] = updatedLog;

  res.status(200).json({
    status: 'success',
    message: 'Trial log updated successfully',
    data: {
      trialLog: updatedLog
    }
  });
});

exports.deleteTrialLog = catchAsync(async (req, res, next) => {
  const logIndex = mockTrialLogs.findIndex(log => 
    log.id === parseInt(req.params.id) && log.user === req.user.id
  );

  if (logIndex === -1) {
    return next(new AppError('Trial log not found or you do not have permission', 404));
  }

  mockTrialLogs.splice(logIndex, 1);

  res.status(204).json({
    status: 'success',
    message: 'Trial log deleted successfully'
  });
});
