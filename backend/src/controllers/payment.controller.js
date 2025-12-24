const paymentService = require('../services/payment.service');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { HTTP_STATUS, AUDIT_ACTIONS } = require('../config/constants');

class PaymentController {
  /**
   * Create payment
   */
  async createPayment(req, res, next) {
    try {
      const paymentData = {
        ...req.body,
        created_by: req.user.id
      };

      const payment = await paymentService.createPayment(paymentData);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.CREATE,
        'payment',
        payment.id,
        { student_id: payment.student_id, amount: payment.amount },
        req.ip
      );

      logger.info(`Payment created: ${payment.id} for student ${payment.student_id}`);

      return ApiResponse.success(
        res,
        payment,
        'Payment recorded successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      logger.error('Create payment error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get all payments
   */
  async getAllPayments(req, res, next) {
    try {
      const {
        student_id,
        status,
        payment_month,
        payment_year,
        from_date,
        to_date,
        page,
        limit
      } = req.query;

      const filters = {};
      if (student_id) filters.student_id = student_id;
      if (status) filters.status = status;
      if (payment_month) filters.payment_month = payment_month;
      if (payment_year) filters.payment_year = payment_year;
      if (from_date) filters.from_date = from_date;
      if (to_date) filters.to_date = to_date;

      const result = await paymentService.getAllPayments(
        filters,
        parseInt(page),
        parseInt(limit)
      );

      return ApiResponse.success(res, result, 'Payments fetched successfully');
    } catch (error) {
      logger.error('Get payments error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get payment by ID
   */
  async getPaymentById(req, res, next) {
    try {
      const { id } = req.params;
      const payment = await paymentService.getPaymentById(id);

      return ApiResponse.success(res, payment, 'Payment fetched successfully');
    } catch (error) {
      logger.error('Get payment error:', error);
      return ApiResponse.error(res, error.message, 404);
    }
  }

  /**
   * Update payment
   */
  async updatePayment(req, res, next) {
    try {
      const { id } = req.params;
      const payment = await paymentService.updatePayment(id, req.body);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'payment',
        id,
        { updates: req.body },
        req.ip
      );

      logger.info(`Payment updated: ${id}`);

      return ApiResponse.success(res, payment, 'Payment updated successfully');
    } catch (error) {
      logger.error('Update payment error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Delete payment
   */
  async deletePayment(req, res, next) {
    try {
      const { id } = req.params;
      await paymentService.deletePayment(id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.DELETE,
        'payment',
        id,
        {},
        req.ip
      );

      logger.info(`Payment deleted: ${id}`);

      return ApiResponse.success(res, null, 'Payment deleted successfully');
    } catch (error) {
      logger.error('Delete payment error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get student payment history
   */
  async getStudentPaymentHistory(req, res, next) {
    try {
      const { studentId } = req.params;
      const history = await paymentService.getStudentPaymentHistory(studentId);

      return ApiResponse.success(res, history, 'Payment history fetched successfully');
    } catch (error) {
      logger.error('Get payment history error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get monthly collection
   */
  async getMonthlyCollection(req, res, next) {
    try {
      const { month, year } = req.query;
      const collection = await paymentService.getMonthlyCollection(
        parseInt(month),
        parseInt(year)
      );

      return ApiResponse.success(res, collection, 'Monthly collection fetched successfully');
    } catch (error) {
      logger.error('Get monthly collection error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get due list
   */
  async getDueList(req, res, next) {
    try {
      const { month, year } = req.query;
      const dueList = await paymentService.getDueList(
        month ? parseInt(month) : undefined,
        year ? parseInt(year) : undefined
      );

      return ApiResponse.success(res, dueList, 'Due list fetched successfully');
    } catch (error) {
      logger.error('Get due list error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get overdue payments
   */
  async getOverduePayments(req, res, next) {
    try {
      const overduePayments = await paymentService.getOverduePayments();

      return ApiResponse.success(res, overduePayments, 'Overdue payments fetched successfully');
    } catch (error) {
      logger.error('Get overdue payments error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new PaymentController();