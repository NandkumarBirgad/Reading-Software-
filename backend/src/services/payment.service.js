const Payment = require('../models/Payment');
const Student = require('../models/Student');
const { PAYMENT_STATUS } = require('../config/constants');
const { getCurrentMonthYear, isPaymentOverdue } = require('../utils/dateUtils');

class PaymentService {
  /**
   * Create payment
   */
  async createPayment(paymentData) {
    // Check if student exists
    const student = await Student.findById(paymentData.student_id);
    if (!student) {
      throw new Error('Student not found');
    }

    // Check if payment already exists for this month/year
    const existingPayment = await Payment.findByStudentAndMonth(
      paymentData.student_id,
      paymentData.payment_month,
      paymentData.payment_year
    );

    if (existingPayment) {
      throw new Error('Payment for this month already exists');
    }

    const paymentId = await Payment.create(paymentData);
    return await Payment.findById(paymentId);
  }

  /**
   * Update payment
   */
  async updatePayment(id, updateData) {
    const payment = await Payment.findById(id);
    if (!payment) {
      throw new Error('Payment not found');
    }

    await Payment.update(id, updateData);
    return await Payment.findById(id);
  }

  /**
   * Delete payment
   */
  async deletePayment(id) {
    const payment = await Payment.findById(id);
    if (!payment) {
      throw new Error('Payment not found');
    }

    return await Payment.delete(id);
  }

  /**
   * Get payment by ID
   */
  async getPaymentById(id) {
    const payment = await Payment.findById(id);
    if (!payment) {
      throw new Error('Payment not found');
    }
    return payment;
  }

  /**
   * Get all payments with filters
   */
  async getAllPayments(filters, page, limit) {
    return await Payment.findAll(filters, page, limit);
  }

  /**
   * Get student payment history
   */
  async getStudentPaymentHistory(studentId) {
    const student = await Student.findById(studentId);
    if (!student) {
      throw new Error('Student not found');
    }

    return await Payment.getStudentHistory(studentId);
  }

  /**
   * Get monthly collection report
   */
  async getMonthlyCollection(month, year) {
    return await Payment.getMonthlyCollection(month, year);
  }

  /**
   * Get due list (students who haven't paid for current month)
   */
  async getDueList(month, year) {
    const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
    const targetMonth = month || currentMonth;
    const targetYear = year || currentYear;

    // Get all active students
    const { data: activeStudents } = await Student.findAll({ status: 'active' }, 1, 1000);

    const dueList = [];

    for (const student of activeStudents) {
      // Check if payment exists
      const payment = await Payment.findByStudentAndMonth(student.id, targetMonth, targetYear);

      if (!payment || payment.status !== PAYMENT_STATUS.PAID) {
        const isOverdue = isPaymentOverdue(targetMonth, targetYear);
        dueList.push({
          student_id: student.id,
          student_name: student.name,
          student_email: student.email,
          student_phone: student.phone,
          monthly_fee: student.monthly_fee,
          payment_month: targetMonth,
          payment_year: targetYear,
          payment_status: payment ? payment.status : PAYMENT_STATUS.PENDING,
          is_overdue: isOverdue
        });
      }
    }

    return dueList;
  }

  /**
   * Get overdue payments
   */
  async getOverduePayments() {
    return await Payment.getOverduePayments();
  }

  /**
   * Mark overdue payments
   */
  async markOverduePayments() {
    const { month: currentMonth, year: currentYear } = getCurrentMonthYear();

    // Get all pending payments from previous months
    const [rows] = await Payment.findAll({ status: PAYMENT_STATUS.PENDING }, 1, 1000);

    let updatedCount = 0;

    for (const payment of rows.data) {
      if (isPaymentOverdue(payment.payment_month, payment.payment_year)) {
        await Payment.update(payment.id, { status: PAYMENT_STATUS.OVERDUE });
        updatedCount++;
      }
    }

    return { updated: updatedCount };
  }

  /**
   * Get payment dashboard statistics
   */
  async getDashboardStats() {
    const { month, year } = getCurrentMonthYear();
    const monthlyStats = await Payment.getMonthlyCollection(month, year);
    const overduePayments = await this.getOverduePayments();

    return {
      current_month: {
        month,
        year,
        ...monthlyStats
      },
      overdue_count: overduePayments.length,
      overdue_amount: overduePayments.reduce((sum, p) => sum + parseFloat(p.amount), 0)
    };
  }
}

module.exports = new PaymentService();