const express = require('express');
const authController = require('../controllers/authController');
const { protect, restrictTo } = require('../middleware/auth');

const router = express.Router();

// ====================================
// PUBLIC ROUTES (No authentication required)
// ====================================

// User registration and authentication
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

// Password reset functionality
router.post('/forgot-password', authController.forgotPassword);
router.patch('/reset-password/:token', authController.resetPassword);

// Email verification
router.get('/verify-email/:token', authController.verifyEmail);
router.post('/resend-verification-email', authController.resendVerificationEmail);

// ====================================
// PROTECTED ROUTES (Require authentication)
// ====================================
router.use(protect);

// Current user operations
router.get('/me', authController.getMe);
router.patch('/update-me', authController.updateMe);
router.delete('/delete-me', authController.deleteMe);
router.patch('/update-password', authController.updatePassword);

// ====================================
// ADMIN ROUTES (Require admin privileges)
// ====================================
router.use(restrictTo('admin'));

// User management
router.get('/users', authController.getAllUsers);
router.route('/users/:id')
  .get(authController.getUser)
  .patch(authController.updateUser)
  .delete(authController.deleteUser);

// Account status management
router.patch('/users/:id/status', authController.updateUserStatus);
router.patch('/users/:id/role', authController.updateUserRole);

module.exports = router;
