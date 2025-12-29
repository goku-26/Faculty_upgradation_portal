// server/routes/courseRoutes.js
const express = require('express');
const courseController = require('../controllers/courseController');
const authController = require('../controllers/authController');
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', courseController.getAllCourses);
router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid course ID')
], validate, courseController.getCourse);

// Protected routes (require authentication)
router.use(authController.protect);

// Instructor-only routes
router.use(authController.restrictTo('instructor', 'admin'));

router.post(
  '/',
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive number'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  validate,
  courseController.createCourse
);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid course ID'),
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('duration').optional().isInt({ min: 1 }).withMessage('Duration must be a positive number')
  ],
  validate,
  courseController.updateCourse
);

router.delete(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid course ID')
  ],
  validate,
  courseController.deleteCourse
);

module.exports = router;