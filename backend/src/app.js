const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const path = require('path');
const fs = require('fs');

// Middleware
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

// Database
const { testConnection } = require('./config/database');

// Routes
const routes = require('./routes');

// Logger
const logger = require('./utils/logger');

// Create app
const app = express();

// ============================================================================
// SECURITY
// ============================================================================

app.use(
  helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: false, // frontend (Vite/React) safe
  })
);

// ============================================================================
// CORS (DEV FRIENDLY + PROD READY)
// ============================================================================

app.use(
  cors({
    origin: (origin, callback) => {
      // allow Postman / mobile apps
      if (!origin) return callback(null, true);

      const allowedOrigins = [
        'http://localhost:5173',
        'http://localhost:3000',
      ];

      // allow all in development
      if (process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error('CORS policy does not allow this origin'),
        false
      );
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ============================================================================
// GENERAL MIDDLEWARE
// ============================================================================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());

// ============================================================================
// LOGGER
// ============================================================================

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  const logsDir = path.join(__dirname, '../logs');
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
  }

  const accessLogStream = fs.createWriteStream(
    path.join(logsDir, 'access.log'),
    { flags: 'a' }
  );

  app.use(morgan('combined', { stream: accessLogStream }));
}

// ============================================================================
// RATE LIMITING
// ============================================================================

app.set('trust proxy', 1);
app.use('/api', apiLimiter);

// ============================================================================
// ROUTES
// ============================================================================

// Root
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Abhyasika Management System API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API
const API_PREFIX = process.env.API_PREFIX || '/api/v1';
app.use(API_PREFIX, routes);

// ============================================================================
// ERROR HANDLING
// ============================================================================

app.use(notFoundHandler);
app.use(errorHandler);

// ============================================================================
// DATABASE INIT
// ============================================================================

(async function initDB() {
  try {
    const connected = await testConnection();
    if (connected) {
      logger.info('✅ Database connected successfully');
    } else {
      logger.warn('⚠️ Database connection warning');
    }
  } catch (err) {
    logger.error('❌ Database connection failed:', err.message);
  }
})();

// ============================================================================
// PROCESS SAFETY
// ============================================================================

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down...');
  process.exit(0);
});

module.exports = app;
