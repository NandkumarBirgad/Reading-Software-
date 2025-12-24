const Seat = require('../models/Seat');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { HTTP_STATUS, AUDIT_ACTIONS } = require('../config/constants');

class SeatController {
  /**
   * Create new seat
   */
  async createSeat(req, res, next) {
    try {
      const { seat_number } = req.body;

      // Check if seat already exists
      const existing = await Seat.findBySeatNumber(seat_number);
      if (existing) {
        return ApiResponse.conflict(res, 'Seat number already exists');
      }

      const seatId = await Seat.create(seat_number);
      const seat = await Seat.findById(seatId);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.CREATE,
        'seat',
        seatId,
        { seat_number },
        req.ip
      );

      logger.info(`Seat created: ${seat_number}`);

      return ApiResponse.success(
        res,
        seat,
        'Seat created successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      logger.error('Create seat error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get all seats
   */
  async getAllSeats(req, res, next) {
    try {
      const { is_occupied, is_active } = req.query;

      const filters = {};
      if (is_occupied !== undefined) filters.is_occupied = is_occupied === 'true';
      if (is_active !== undefined) filters.is_active = is_active === 'true';

      const seats = await Seat.findAll(filters);

      return ApiResponse.success(res, seats, 'Seats fetched successfully');
    } catch (error) {
      logger.error('Get seats error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get seat by ID
   */
  async getSeatById(req, res, next) {
    try {
      const { id } = req.params;
      const seat = await Seat.findById(id);

      if (!seat) {
        return ApiResponse.notFound(res, 'Seat not found');
      }

      return ApiResponse.success(res, seat, 'Seat fetched successfully');
    } catch (error) {
      logger.error('Get seat error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Update seat
   */
  async updateSeat(req, res, next) {
    try {
      const { id } = req.params;

      const success = await Seat.update(id, req.body);

      if (!success) {
        return ApiResponse.notFound(res, 'Seat not found');
      }

      const seat = await Seat.findById(id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'seat',
        id,
        { updates: req.body },
        req.ip
      );

      logger.info(`Seat updated: ${id}`);

      return ApiResponse.success(res, seat, 'Seat updated successfully');
    } catch (error) {
      logger.error('Update seat error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get seat occupancy statistics
   */
  async getOccupancyStats(req, res, next) {
    try {
      const stats = await Seat.getOccupancyStats();

      return ApiResponse.success(res, stats, 'Occupancy statistics fetched successfully');
    } catch (error) {
      logger.error('Get occupancy stats error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new SeatController();