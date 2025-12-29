const express = require('express');
const studentController = require('../controllers/studentController');
const authController = require('../controllers/authController');
const { param, query } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Student-only routes
router.use(authController.restrictTo('student'));

router.get('/courses/enrolled', studentController.getEnrolledCourses);

router.get('/courses/:id/content', [
  param('id').isMongoId().withMessage('Invalid course ID'),
  query('moduleId').optional().isMongoId().withMessage('Invalid module ID'),
  query('lessonId').optional().isMongoId().withMessage('Invalid lesson ID')
], validate, studentController.getCourseContent);

router.get('/progress', studentController.getProgress);

router.get('/progress/course/:courseId', [
  param('courseId').isMongoId().withMessage('Invalid course ID')
], validate, studentController.getCourseProgress);

router.post('/progress', studentController.updateProgress);

router.get('/leaderboard', [
  query('timeframe').optional().isIn(['weekly', 'monthly', 'all-time']).withMessage('Invalid timeframe'),
  query('courseId').optional().isMongoId().withMessage('Invalid course ID'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], validate, studentController.getLeaderboard);

router.get('/notifications', [
  query('type').optional().isIn(['all', 'unread', 'achievement', 'progress', 'system']).withMessage('Invalid notification type'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50')
], validate, studentController.getNotifications);

router.patch('/notifications/:id/read', [
  param('id').isMongoId().withMessage('Invalid notification ID')
], validate, studentController.markNotificationRead);

router.patch('/notifications/read-all', studentController.markAllNotificationsRead);

router.get('/profile', studentController.getProfile);

router.patch('/profile', studentController.updateProfile);

// Progress routes to match client API
router.get('/progress', studentController.getProgress);

router.get('/progress/course/:courseId', [
  param('courseId').isMongoId().withMessage('Invalid course ID')
], validate, studentController.getCourseProgress);

router.post('/progress', studentController.updateProgress);

module.exports = router;
