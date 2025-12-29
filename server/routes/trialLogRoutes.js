const express = require('express');
const trialLogController = require('../controllers/trialLogController');
const authController = require('../controllers/authController');
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Teacher-only routes
router.use(authController.restrictTo('teacher'));

router.post(
  '/',
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('category').isIn(['teaching_method', 'assessment', 'technology', 'pedagogy', 'other']).withMessage('Invalid category'),
    body('outcome').isIn(['success', 'partial_success', 'failure']).withMessage('Invalid outcome'),
    body('lessons').notEmpty().withMessage('Lessons learned are required'),
    body('isPrivate').optional().isBoolean().withMessage('Is private must be boolean'),
    body('tags').optional().isString().withMessage('Tags must be a string')
  ],
  validate,
  trialLogController.createTrialLog
);

router.get('/', trialLogController.getTrialLogs);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid trial log ID'),
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('isPrivate').optional().isBoolean().withMessage('Is private must be boolean')
  ],
  validate,
  trialLogController.updateTrialLog
);

router.delete(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid trial log ID')
  ],
  validate,
  trialLogController.deleteTrialLog
);

module.exports = router;
