const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/notice.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');
const { validate, validateQuery } = require('../middleware/validation');
const {
  createNoticeSchema,
  updateNoticeSchema,
  noticeFiltersSchema
} = require('../validators/notice.validator');

/**
 * @route   POST /api/v1/notices
 * @desc    Create new notice
 * @access  Private (Admin only)
 */
router.post('/', authenticate, adminOnly, validate(createNoticeSchema), noticeController.createNotice);

/**
 * @route   GET /api/v1/notices
 * @desc    Get all notices
 * @access  Private
 */
router.get('/', authenticate, validateQuery(noticeFiltersSchema), noticeController.getAllNotices);

/**
 * @route   GET /api/v1/notices/:id
 * @desc    Get notice by ID
 * @access  Private
 */
router.get('/:id', authenticate, noticeController.getNoticeById);

/**
 * @route   PUT /api/v1/notices/:id
 * @desc    Update notice
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, adminOnly, validate(updateNoticeSchema), noticeController.updateNotice);

/**
 * @route   DELETE /api/v1/notices/:id
 * @desc    Delete notice
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, adminOnly, noticeController.deleteNotice);

module.exports = router;