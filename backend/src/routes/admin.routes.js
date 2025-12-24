const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

/**
 * @route   GET /api/v1/admin/list
 * @desc    Get all admins
 * @access  Private (Admin only)
 */
router.get('/list', authenticate, adminOnly, adminController.getAllAdmins);

/**
 * @route   GET /api/v1/admin/audit-logs
 * @desc    Get audit logs
 * @access  Private (Admin only)
 */
router.get('/audit-logs', authenticate, adminOnly, adminController.getAuditLogs);

module.exports = router;