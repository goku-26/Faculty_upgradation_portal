const express = require('express');
const reportController = require('../controllers/reportController');
const authController = require('../controllers/authController');
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Teacher-only routes
router.use(authController.restrictTo('teacher'));

router.post(
  '/submit',
  [
    body('title').notEmpty().withMessage('Report title is required'),
    body('type').isIn(['quarterly', 'monthly', 'annual', 'custom']).withMessage('Invalid report type'),
    body('period').notEmpty().withMessage('Reporting period is required'),
    body('courses').isArray().withMessage('Courses must be an array'),
    body('metrics').isArray().withMessage('Metrics must be an array'),
    body('achievements').notEmpty().withMessage('Achievements are required'),
    body('challenges').notEmpty().withMessage('Challenges are required'),
    body('improvements').notEmpty().withMessage('Improvements are required'),
    body('goals').notEmpty().withMessage('Goals are required'),
    body('additional_notes').optional().isString().withMessage('Additional notes must be a string'),
    body('isDraft').optional().isBoolean().withMessage('Is draft must be boolean')
  ],
  validate,
  reportController.submitReport
);

router.get('/', reportController.getReports);

router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid report ID')
], validate, reportController.getReport);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid report ID'),
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('achievements').optional().notEmpty().withMessage('Achievements cannot be empty'),
    body('isDraft').optional().isBoolean().withMessage('Is draft must be boolean')
  ],
  validate,
  reportController.updateReport
);

router.delete(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid report ID')
  ],
  validate,
  reportController.deleteReport
);

module.exports = router;
