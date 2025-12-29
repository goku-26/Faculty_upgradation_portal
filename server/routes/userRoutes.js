// server/routes/userRoutes.js
const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/userController');
const authController = require('../controllers/authController');
const validate = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authController.protect);

// Profile management endpoints
router.get('/me', userController.getProfile);

router.patch('/me', [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('bio').optional().isString().withMessage('Bio must be a string'),
  body('department').optional().isString().withMessage('Department must be a string'),
  body('designation').optional().isString().withMessage('Designation must be a string')
], validate, userController.updateProfile);

router.patch('/change-password', [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.newPassword) {
      throw new Error('Password confirmation does not match');
    }
    return true;
  })
], validate, userController.changePassword);

module.exports = router;