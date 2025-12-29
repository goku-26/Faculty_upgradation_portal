const express = require('express');
const innovationController = require('../controllers/innovationController');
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
    body('category').isIn(['smartboard', 'lms', 'gamification', 'ai_tools', 'assessment_tools', 'collaboration', 'other']).withMessage('Invalid category'),
    body('hoursSpent').isFloat({ min: 0.5, max: 100 }).withMessage('Hours spent must be between 0.5 and 100'),
    body('evidenceUrl').optional().isURL().withMessage('Evidence URL must be valid')
  ],
  validate,
  innovationController.logInnovation
);

router.get('/', innovationController.getInnovations);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid innovation ID'),
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('category').optional().isIn(['smartboard', 'lms', 'gamification', 'ai_tools', 'assessment_tools', 'collaboration', 'other']).withMessage('Invalid category'),
    body('hoursSpent').optional().isFloat({ min: 0.5, max: 100 }).withMessage('Hours spent must be between 0.5 and 100')
  ],
  validate,
  innovationController.updateInnovation
);

router.delete(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid innovation ID')
  ],
  validate,
  innovationController.deleteInnovation
);

module.exports = router;
