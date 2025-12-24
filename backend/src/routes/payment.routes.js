const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly, selfOrAdmin } = require('../middleware/rbac');
const { validate, validateQuery } = require('../middleware/validation');
const {
  createPaymentSchema,
  updatePaymentSchema,
  paymentFiltersSchema,
  dueListSchema
} = require('../validators/payment.validator');

/**
 * @route   POST /api/v1/payments
 * @desc    Create payment
 * @access  Private (Admin only)
 */
router.post('/', authenticate, adminOnly, validate(createPaymentSchema), paymentController.createPayment);

/**
 * @route   GET /api/v1/payments
 * @desc    Get all payments with filters
 * @access  Private (Admin only)
 */
router.get('/', authenticate, adminOnly, validateQuery(paymentFiltersSchema), paymentController.getAllPayments);

/**
 * @route   GET /api/v1/payments/monthly-collection
 * @desc    Get monthly collection report
 * @access  Private (Admin only)
 */
router.get('/monthly-collection', authenticate, adminOnly, paymentController.getMonthlyCollection);

/**
 * @route   GET /api/v1/payments/due-list
 * @desc    Get due list
 * @access  Private (Admin only)
 */
router.get('/due-list', authenticate, adminOnly, validateQuery(dueListSchema), paymentController.getDueList);

/**
 * @route   GET /api/v1/payments/overdue
 * @desc    Get overdue payments
 * @access  Private (Admin only)
 */
router.get('/overdue', authenticate, adminOnly, paymentController.getOverduePayments);

/**
 * @route   GET /api/v1/payments/student/:studentId
 * @desc    Get student payment history
 * @access  Private (Admin or Self)
 */
router.get('/student/:studentId', authenticate, selfOrAdmin, paymentController.getStudentPaymentHistory);

/**
 * @route   GET /api/v1/payments/:id
 * @desc    Get payment by ID
 * @access  Private (Admin only)
 */
router.get('/:id', authenticate, adminOnly, paymentController.getPaymentById);

/**
 * @route   PUT /api/v1/payments/:id
 * @desc    Update payment
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, adminOnly, validate(updatePaymentSchema), paymentController.updatePayment);

/**
 * @route   DELETE /api/v1/payments/:id
 * @desc    Delete payment
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, adminOnly, paymentController.deletePayment);

module.exports = router;