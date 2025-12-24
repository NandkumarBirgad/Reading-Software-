const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly, studentOnly } = require('../middleware/rbac');

/**
 * @route   GET /api/v1/dashboard/admin
 * @desc    Get admin dashboard statistics
 * @access  Private (Admin only)
 */
router.get('/admin', authenticate, adminOnly, dashboardController.getAdminDashboard);

/**
 * @route   GET /api/v1/dashboard/student
 * @desc    Get student dashboard
 * @access  Private (Student only)
 */
router.get('/student', authenticate, studentOnly, dashboardController.getStudentDashboard);

module.exports = router;