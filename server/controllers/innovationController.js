const Innovation = require('../models/Innovation');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.logInnovation = catchAsync(async (req, res, next) => {
  const innovationData = {
    user: req.user.id,
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    hoursSpent: req.body.hoursSpent || 1,
    evidenceLinks: req.body.evidenceUrl ? [{ url: req.body.evidenceUrl, description: 'Evidence' }] : [],
    status: 'pending'
  };

  const innovation = await Innovation.create(innovationData);

  res.status(201).json({
    status: 'success',
    message: 'Innovation logged successfully',
    data: {
      innovation
    }
  });
});

exports.getInnovations = catchAsync(async (req, res, next) => {
  const innovations = await Innovation.find({ user: req.user.id })
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: innovations.length,
    data: {
      innovations
    }
  });
});

exports.updateInnovation = catchAsync(async (req, res, next) => {
  const innovation = await Innovation.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!innovation) {
    return next(new AppError('Innovation not found or you do not have permission', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Innovation updated successfully',
    data: {
      innovation
    }
  });
});

exports.deleteInnovation = catchAsync(async (req, res, next) => {
  const innovation = await Innovation.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
  });

  if (!innovation) {
    return next(new AppError('Innovation not found or you do not have permission', 404));
  }

  res.status(204).json({
    status: 'success',
    message: 'Innovation deleted successfully'
  });
});
