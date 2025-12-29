const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock credit data - replace with actual database model
const mockCredits = {
  total: 75,
  earned: 65,
  pending: 10,
  required: 100,
  expiryDate: '2024-12-31',
  history: [
    {
      id: 1,
      activity: 'Teaching Innovation Workshop',
      date: '2023-10-15',
      credits: 20,
      status: 'approved',
      type: 'professional_development',
    },
    {
      id: 2,
      activity: 'Course Material Development',
      date: '2023-11-05',
      credits: 15,
      status: 'pending',
      type: 'course_development',
    }
  ]
};

exports.logCredits = catchAsync(async (req, res, next) => {
  const { activity, date, credits, description, evidence } = req.body;

  // Create new credit entry
  const newCredit = {
    id: Date.now(),
    activity,
    date: new Date(date),
    credits: parseFloat(credits),
    status: 'pending',
    type: 'professional_development',
    description,
    evidence,
    user: req.user.id,
    createdAt: new Date()
  };

  // In a real implementation, save to database
  mockCredits.history.push(newCredit);
  mockCredits.pending += parseFloat(credits);

  res.status(201).json({
    status: 'success',
    message: 'Credits logged successfully',
    data: {
      credit: newCredit
    }
  });
});

exports.getCreditStatus = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      totalCredits: mockCredits.total,
      earnedCredits: mockCredits.earned,
      pendingCredits: mockCredits.pending,
      requiredCredits: mockCredits.required,
      expiryDate: mockCredits.expiryDate,
      completionPercentage: (mockCredits.total / mockCredits.required) * 100
    }
  });
});

exports.getCreditHistory = catchAsync(async (req, res, next) => {
  const userCredits = mockCredits.history.filter(credit => 
    credit.user === req.user.id || !credit.user // Include mock data
  );

  res.status(200).json({
    status: 'success',
    results: userCredits.length,
    data: {
      credits: userCredits.sort((a, b) => new Date(b.date) - new Date(a.date))
    }
  });
});

exports.transferCredits = catchAsync(async (req, res, next) => {
  const { recipientEmail, credits, reason } = req.body;

  // In a real implementation, find recipient and transfer credits
  // For now, just return success with mock data
  const transfer = {
    id: Date.now(),
    from: req.user.email,
    to: recipientEmail,
    credits: parseFloat(credits),
    reason,
    status: 'completed',
    date: new Date(),
    transactionId: `TXN${Date.now()}`
  };

  res.status(200).json({
    status: 'success',
    message: 'Credits transferred successfully',
    data: {
      transfer
    }
  });
});
