const logger = require('../utils/logger');
const ApiResponse = require('../utils/response');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Global error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip
  });

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return ApiResponse.validationError(res, err.details);
  }

  if (err.name === 'UnauthorizedError') {
    return ApiResponse.unauthorized(res, err.message);
  }

  if (err.code === 'ER_DUP_ENTRY') {
    return ApiResponse.conflict(res, 'Duplicate entry found');
  }

  // Default error response
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = process.env.NODE_ENV === 'production' 
    ? 'Internal server error' 
    : err.message;

  return ApiResponse.error(res, message, statusCode);
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res) => {
  return ApiResponse.notFound(res, `Route ${req.originalUrl} not found`);
};

module.exports = {
  errorHandler,
  notFoundHandler
};