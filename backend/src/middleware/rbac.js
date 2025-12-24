const ApiResponse = require('../utils/response');
const { USER_ROLES } = require('../config/constants');

/**
 * Role-based access control middleware
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return ApiResponse.unauthorized(res, 'User not authenticated');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return ApiResponse.forbidden(res, 'You do not have permission to access this resource');
    }

    next();
  };
};

/**
 * Admin only access
 */
const adminOnly = authorize(USER_ROLES.ADMIN);

/**
 * Student only access
 */
const studentOnly = authorize(USER_ROLES.STUDENT);

/**
 * Self or admin access (student can access own data, admin can access any)
 */
const selfOrAdmin = (req, res, next) => {
  if (!req.user) {
    return ApiResponse.unauthorized(res, 'User not authenticated');
  }

  const requestedUserId = parseInt(req.params.id || req.params.studentId);
  
  if (req.user.role === USER_ROLES.ADMIN || req.user.id === requestedUserId) {
    return next();
  }

  return ApiResponse.forbidden(res, 'You can only access your own data');
};

module.exports = {
  authorize,
  adminOnly,
  studentOnly,
  selfOrAdmin
};