const authService = require('../services/auth.service');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { USER_ROLES } = require('../config/constants');

class AuthController {
  /**
   * Admin login
   */
  async adminLogin(req, res, next) {
    try {
      const { email, password } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;

      const { admin, token } = await authService.loginAdmin(email, password);

      // Log login
      await auditService.logLogin(admin.id, USER_ROLES.ADMIN, ipAddress);

      logger.info(`Admin login successful: ${email}`);

      return ApiResponse.success(res, {
        user: admin,
        token,
        role: USER_ROLES.ADMIN
      }, 'Login successful');
    } catch (error) {
      logger.error('Admin login error:', error);
      return ApiResponse.error(res, error.message, 401);
    }
  }

  /**
   * Student login
   */
  async studentLogin(req, res, next) {
    try {
      const { email, password } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;

      const { student, token } = await authService.loginStudent(email, password);

      // Log login
      await auditService.logLogin(student.id, USER_ROLES.STUDENT, ipAddress);

      logger.info(`Student login successful: ${email}`);

      return ApiResponse.success(res, {
        user: student,
        token,
        role: USER_ROLES.STUDENT
      }, 'Login successful');
    } catch (error) {
      logger.error('Student login error:', error);
      return ApiResponse.error(res, error.message, 401);
    }
  }

  /**
   * Change password
   */
  async changePassword(req, res, next) {
    try {
      const { oldPassword, newPassword } = req.body;
      const { id, role } = req.user;

      await authService.changePassword(id, role, oldPassword, newPassword);

      logger.info(`Password changed for user: ${id}`);

      return ApiResponse.success(res, null, 'Password changed successfully');
    } catch (error) {
      logger.error('Change password error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get current user profile
   */
  async getProfile(req, res, next) {
    try {
      const { id, email, role } = req.user;

      return ApiResponse.success(res, {
        id,
        email,
        role
      }, 'Profile fetched successfully');
    } catch (error) {
      logger.error('Get profile error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Logout (client-side token removal)
   */
  async logout(req, res, next) {
    try {
      // In JWT, logout is handled on client side by removing token
      // Server can maintain a blacklist for revoked tokens (advanced)
      
      logger.info(`User logout: ${req.user.id}`);

      return ApiResponse.success(res, null, 'Logout successful');
    } catch (error) {
      logger.error('Logout error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new AuthController();