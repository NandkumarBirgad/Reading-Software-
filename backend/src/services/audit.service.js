const AuditLog = require('../models/AuditLog');

class AuditService {
  /**
   * Log action
   */
  async log(logData) {
    try {
      await AuditLog.create(logData);
    } catch (error) {
      // Don't throw error for audit log failures
      console.error('Audit log error:', error);
    }
  }

  /**
   * Log user login
   */
  async logLogin(userId, userType, ipAddress) {
    await this.log({
      user_id: userId,
      user_type: userType,
      action: 'login',
      entity_type: null,
      entity_id: null,
      details: { timestamp: new Date() },
      ip_address: ipAddress
    });
  }

  /**
   * Log CRUD operations
   */
  async logCRUD(userId, userType, action, entityType, entityId, details, ipAddress) {
    await this.log({
      user_id: userId,
      user_type: userType,
      action,
      entity_type: entityType,
      entity_id: entityId,
      details,
      ip_address: ipAddress
    });
  }

  /**
   * Get audit logs
   */
  async getLogs(filters, page, limit) {
    return await AuditLog.findAll(filters, page, limit);
  }
}

module.exports = new AuditService();