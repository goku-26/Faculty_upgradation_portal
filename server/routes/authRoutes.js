const express = require('express');
const authController = require('../controllers/authController');
const { body } = require('express-validator');
const { validate } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
    body('role')
      .optional()
      .isIn(['student', 'teacher', 'admin', 'instructor'])
      .withMessage('Invalid role')
    ,
    body('department')
      .if(body('role').equals('teacher'))
      .notEmpty()
      .withMessage('Department is required for teacher'),
    body('employeeId')
      .if(body('role').equals('teacher'))
      .notEmpty()
      .withMessage('Employee ID is required for teacher'),
    body('designation')
      .optional()
      .isString()
      .withMessage('Designation must be a string')
  ],
  validate,
  authController.register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').exists().withMessage('Password is required')
  ],
  validate,
  authController.login
);

// Protected routes (require authentication)
router.use(authController.protect);

router.get('/me', authController.getMe);
router.get('/logout', authController.logout);

module.exports = router;
