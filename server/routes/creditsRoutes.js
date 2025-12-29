const express = require('express');
const creditsController = require('../controllers/creditsController');
const authController = require('../controllers/authController');
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Teacher-only routes
router.use(authController.restrictTo('teacher'));

router.post(
  '/log',
  [
    body('activity').notEmpty().withMessage('Activity is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('credits').isFloat({ min: 0.1, max: 50 }).withMessage('Credits must be between 0.1 and 50'),
    body('description').notEmpty().withMessage('Description is required'),
    body('evidence').optional().isURL().withMessage('Evidence must be a valid URL')
  ],
  validate,
  creditsController.logCredits
);

router.get('/status', creditsController.getCreditStatus);

router.get('/history', creditsController.getCreditHistory);

router.post(
  '/transfer',
  [
    body('recipientEmail').isEmail().withMessage('Valid recipient email is required'),
    body('credits').isFloat({ min: 0.1, max: 50 }).withMessage('Credits must be between 0.1 and 50'),
    body('reason').notEmpty().withMessage('Transfer reason is required')
  ],
  validate,
  creditsController.transferCredits
);

module.exports = router;
