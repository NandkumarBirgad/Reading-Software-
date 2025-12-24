const Admin = require('../models/Admin');
const AuditLog = require('../models/AuditLog');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');

class AdminController {
  /**
   * Get all admins
   */
  async getAllAdmins(req, res, next) {
    try {
      const admins = await Admin.findAll();

      return ApiResponse.success(res, admins, 'Admins fetched successfully');
    } catch (error) {
      logger.error('Get admins error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get audit logs
   */
  async getAuditLogs(req, res, next) {
    try {
      const {
        user_id,
        user_type,
        action,
        entity_type,
        from_date,
        to_date,
        page,
        limit
      } = req.query;

      const filters = {};
      if (user_id) filters.user_id = user_id;
      if (user_type) filters.user_type = user_type;
      if (action) filters.action = action;
      if (entity_type) filters.entity_type = entity_type;
      if (from_date) filters.from_date = from_date;
      if (to_date) filters.to_date = to_date;

      const result = await AuditLog.findAll(
        filters,
        parseInt(page) || 1,
        parseInt(limit) || 50
      );

      return ApiResponse.success(res, result, 'Audit logs fetched successfully');
    } catch (error) {
      logger.error('Get audit logs error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new AdminController();