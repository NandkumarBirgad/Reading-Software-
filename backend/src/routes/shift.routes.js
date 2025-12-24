const express = require('express');
const router = express.Router();
const shiftController = require('../controllers/shift.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');
const { validate } = require('../middleware/validation');
const { createShiftSchema, updateShiftSchema } = require('../validators/shift.validator');

/**
 * @route   POST /api/v1/shifts
 * @desc    Create new shift
 * @access  Private (Admin only)
 */
router.post('/', authenticate, adminOnly, validate(createShiftSchema), shiftController.createShift);

/**
 * @route   GET /api/v1/shifts
 * @desc    Get all shifts
 * @access  Private
 */
router.get('/', authenticate, shiftController.getAllShifts);

/**
 * @route   GET /api/v1/shifts/:id
 * @desc    Get shift by ID
 * @access  Private
 */
router.get('/:id', authenticate, shiftController.getShiftById);

/**
 * @route   PUT /api/v1/shifts/:id
 * @desc    Update shift
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, adminOnly, validate(updateShiftSchema), shiftController.updateShift);

/**
 * @route   DELETE /api/v1/shifts/:id
 * @desc    Delete shift
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, adminOnly, shiftController.deleteShift);

module.exports = router;