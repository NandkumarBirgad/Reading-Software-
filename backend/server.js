require('dotenv').config();

const app = require('./src/app');
const logger = require('./src/utils/logger');

// Port configuration
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Start server
const server = app.listen(PORT, () => {
  logger.info('='.repeat(50));
  logger.info('🚀 Abhyasika Management System API');
  logger.info('='.repeat(50));
  logger.info(`Environment: ${NODE_ENV}`);
  logger.info(`Server running on port: ${PORT}`);
  logger.info(`API Base URL: http://localhost:${PORT}${process.env.API_PREFIX || '/api/v1'}`);
  logger.info(`Health Check: http://localhost:${PORT}${process.env.API_PREFIX || '/api/v1'}/health`);
  logger.info('='.repeat(50));
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    logger.error(`Port ${PORT} is already in use`);
  } else {
    logger.error('Server error:', error);
  }
  process.exit(1);
});

module.exports = server;




