const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { loginSchema, changePasswordSchema } = require('../validators/auth.validator');
const { authLimiter } = require('../middleware/rateLimiter');

/**
 * @route   POST /api/v1/auth/admin/login
 * @desc    Admin login
 * @access  Public
 */
router.post('/admin/login', authLimiter, validate(loginSchema), authController.adminLogin);

/**
 * @route   POST /api/v1/auth/student/login
 * @desc    Student login
 * @access  Public
 */
router.post('/student/login', authLimiter, validate(loginSchema), authController.studentLogin);

/**
 * @route   POST /api/v1/auth/change-password
 * @desc    Change password
 * @access  Private
 */
router.post('/change-password', authenticate, validate(changePasswordSchema), authController.changePassword);

/**
 * @route   GET /api/v1/auth/profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/profile', authenticate, authController.getProfile);

/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post('/logout', authenticate, authController.logout);

module.exports = router;