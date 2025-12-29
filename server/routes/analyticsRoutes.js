const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const authController = require('../controllers/authController');
const { query, param } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Teacher-only routes
router.use(authController.restrictTo('teacher'));

router.get('/students', analyticsController.getStudentAnalytics);

router.get('/students/:courseId', [
  param('courseId').isMongoId().withMessage('Invalid course ID'),
  query('progressThreshold').optional().isInt({ min: 0, max: 100 }).withMessage('Progress threshold must be between 0 and 100'),
  query('engagementThreshold').optional().isInt({ min: 0, max: 100 }).withMessage('Engagement threshold must be between 0 and 100'),
  query('sortBy').optional().isIn(['progress', 'engagement', 'performance']).withMessage('Invalid sort field')
], validate, analyticsController.getCourseAnalytics);

router.get('/overview', analyticsController.getAnalyticsOverview);

module.exports = router;
