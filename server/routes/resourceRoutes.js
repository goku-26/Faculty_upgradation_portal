const express = require('express');
const resourceController = require('../controllers/resourceController');
const authController = require('../controllers/authController');
const { body, param, query } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Teacher-only routes
router.use(authController.restrictTo('teacher'));

router.get('/', resourceController.getResources);

router.post(
  '/book',
  [
    body('resourceId').notEmpty().withMessage('Resource ID is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('startTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid start time is required (HH:MM)'),
    body('endTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid end time is required (HH:MM)'),
    body('purpose').notEmpty().withMessage('Purpose is required'),
    body('attendees').optional().isInt({ min: 1 }).withMessage('Attendees must be a positive number'),
    body('recurring').optional().isBoolean().withMessage('Recurring must be boolean'),
    body('recurringType').optional().isIn(['weekly', 'monthly']).withMessage('Invalid recurring type')
  ],
  validate,
  resourceController.bookResource
);

router.get('/bookings', [
  query('startDate').optional().isISO8601().withMessage('Valid start date is required'),
  query('endDate').optional().isISO8601().withMessage('Valid end date is required'),
  query('resourceId').optional().isMongoId().withMessage('Valid resource ID is required')
], validate, resourceController.getBookings);

router.patch(
  '/bookings/:id',
  [
    param('id').isMongoId().withMessage('Invalid booking ID'),
    body('startTime').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid start time is required (HH:MM)'),
    body('endTime').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid end time is required (HH:MM)'),
    body('purpose').optional().notEmpty().withMessage('Purpose cannot be empty')
  ],
  validate,
  resourceController.updateBooking
);

router.delete(
  '/bookings/:id',
  [
    param('id').isMongoId().withMessage('Invalid booking ID')
  ],
  validate,
  resourceController.cancelBooking
);

module.exports = router;
