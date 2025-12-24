const Shift = require('../models/Shift');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { HTTP_STATUS, AUDIT_ACTIONS } = require('../config/constants');

class ShiftController {
  /**
   * Create shift
   */
  async createShift(req, res, next) {
    try {
      const shiftId = await Shift.create(req.body);
      const shift = await Shift.findById(shiftId);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.CREATE,
        'shift',
        shiftId,
        { shift_name: shift.name },
        req.ip
      );

      logger.info(`Shift created: ${shift.name}`);

      return ApiResponse.success(
        res,
        shift,
        'Shift created successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      logger.error('Create shift error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get all shifts
   */
  async getAllShifts(req, res, next) {
    try {
      const { active_only } = req.query;
      const shifts = await Shift.findAll(active_only === 'true');

      return ApiResponse.success(res, shifts, 'Shifts fetched successfully');
    } catch (error) {
      logger.error('Get shifts error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get shift by ID
   */
  async getShiftById(req, res, next) {
    try {
      const { id } = req.params;
      const shift = await Shift.findById(id);

      if (!shift) {
        return ApiResponse.notFound(res, 'Shift not found');
      }

      return ApiResponse.success(res, shift, 'Shift fetched successfully');
    } catch (error) {
      logger.error('Get shift error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Update shift
   */
  async updateShift(req, res, next) {
    try {
      const { id } = req.params;

      const success = await Shift.update(id, req.body);

      if (!success) {
        return ApiResponse.notFound(res, 'Shift not found');
      }

      const shift = await Shift.findById(id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'shift',
        id,
        { updates: req.body },
        req.ip
      );

      logger.info(`Shift updated: ${id}`);

      return ApiResponse.success(res, shift, 'Shift updated successfully');
    } catch (error) {
      logger.error('Update shift error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Delete shift
   */
  async deleteShift(req, res, next) {
    try {
      const { id } = req.params;

      const success = await Shift.delete(id);

      if (!success) {
        return ApiResponse.notFound(res, 'Shift not found');
      }

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.DELETE,
        'shift',
        id,
        {},
        req.ip
      );

      logger.info(`Shift deleted: ${id}`);

      return ApiResponse.success(res, null, 'Shift deleted successfully');
    } catch (error) {
      logger.error('Delete shift error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }
}

module.exports = new ShiftController();