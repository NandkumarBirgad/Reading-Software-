const express = require('express');
const router = express.Router();
const { testConnection } = require('../config/database');

// Import all route modules
const authRoutes = require('./auth.routes');
const studentRoutes = require('./student.routes');
const paymentRoutes = require('./payment.routes');
const seatRoutes = require('./seat.routes');
const shiftRoutes = require('./shift.routes');
const noticeRoutes = require('./notice.routes');
const dashboardRoutes = require('./dashboard.routes');
const adminRoutes = require('./admin.routes');

/**
 * Health check endpoint
 */
router.get('/health', async (req, res) => {
  try {
    const dbConnected = await testConnection();
    res.json({
      success: true,
      message: 'Abhyasika API is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: dbConnected ? 'connected' : 'disconnected'
    });
  } catch (error) {
    res.json({
      success: true,
      message: 'Abhyasika API is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: 'error',
      error: error.message
    });
  }
});

/**
 * Mount all routes
 */
router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/payments', paymentRoutes);
router.use('/seats', seatRoutes);
router.use('/shifts', shiftRoutes);
router.use('/notices', noticeRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/admin', adminRoutes);

module.exports = router;