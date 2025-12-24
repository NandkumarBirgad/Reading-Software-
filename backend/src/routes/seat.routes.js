const express = require('express');
const router = express.Router();
const seatController = require('../controllers/seat.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');
const { validate } = require('../middleware/validation');
const { createSeatSchema, updateSeatSchema } = require('../validators/seat.validator');

/**
 * @route   POST /api/v1/seats
 * @desc    Create new seat
 * @access  Private (Admin only)
 */
router.post('/', authenticate, adminOnly, validate(createSeatSchema), seatController.createSeat);

/**
 * @route   GET /api/v1/seats
 * @desc    Get all seats
 * @access  Private
 */
router.get('/', authenticate, seatController.getAllSeats);

/**
 * @route   GET /api/v1/seats/occupancy-stats
 * @desc    Get seat occupancy statistics
 * @access  Private (Admin only)
 */
router.get('/occupancy-stats', authenticate, adminOnly, seatController.getOccupancyStats);

/**
 * @route   GET /api/v1/seats/:id
 * @desc    Get seat by ID
 * @access  Private
 */
router.get('/:id', authenticate, seatController.getSeatById);

/**
 * @route   PUT /api/v1/seats/:id
 * @desc    Update seat
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, adminOnly, validate(updateSeatSchema), seatController.updateSeat);

module.exports = router;