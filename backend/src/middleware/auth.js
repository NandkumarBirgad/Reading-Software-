const authService = require('../services/auth.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Verify JWT token middleware
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ApiResponse.unauthorized(res, 'No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = authService.verifyToken(token);
    
    if (!decoded) {
      return ApiResponse.unauthorized(res, 'Invalid or expired token');
    }

    // Attach user info to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role
    };

    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    return ApiResponse.unauthorized(res, 'Authentication failed');
  }
};

module.exports = { authenticate };