const studentService = require('../services/student.service');
const paymentService = require('../services/payment.service');
const Seat = require('../models/Seat');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { getCurrentMonthYear } = require('../utils/dateUtils');

class DashboardController {
  /**
   * Get admin dashboard statistics
   */
  async getAdminDashboard(req, res, next) {
    try {
      // Get student statistics
      const studentStats = await studentService.getStatistics();

      // Get payment statistics
      const paymentStats = await paymentService.getDashboardStats();

      // Get seat statistics
      const seatStats = await Seat.getOccupancyStats();

      const { month, year } = getCurrentMonthYear();

      const dashboard = {
        students: {
          total: studentStats.total,
          active: studentStats.active,
          inactive: studentStats.inactive,
          waiting: studentStats.waiting
        },
        seats: {
          total: seatStats.total_seats,
          occupied: seatStats.occupied_seats,
          available: seatStats.available_seats,
          occupancy_percentage: seatStats.total_seats > 0
            ? ((seatStats.occupied_seats / seatStats.total_seats) * 100).toFixed(2)
            : 0
        },
        payments: {
          current_month: {
            month,
            year,
            total_collection: paymentStats.current_month.paid_amount || 0,
            pending_amount: paymentStats.current_month.pending_amount || 0,
            paid_count: paymentStats.current_month.paid_count || 0,
            pending_count: paymentStats.current_month.pending_count || 0
          },
          overdue: {
            count: paymentStats.overdue_count,
            amount: paymentStats.overdue_amount
          }
        }
      };

      return ApiResponse.success(res, dashboard, 'Dashboard data fetched successfully');
    } catch (error) {
      logger.error('Get admin dashboard error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get student dashboard
   */
  async getStudentDashboard(req, res, next) {
    try {
      const studentId = req.user.id;

      // Get student details
      const student = await studentService.getStudentById(studentId);

      // Get payment history
      const paymentHistory = await paymentService.getStudentPaymentHistory(studentId);

      // Get current month payment status
      const { month, year } = getCurrentMonthYear();
      const currentMonthPayment = paymentHistory.find(
        p => p.payment_month === month && p.payment_year === year
      );

      const dashboard = {
        student: {
          id: student.id,
          name: student.name,
          email: student.email,
          phone: student.phone,
          status: student.status,
          monthly_fee: student.monthly_fee,
          joining_date: student.joining_date
        },
        seat: student.seat_number
          ? {
              seat_number: student.seat_number,
              shift_name: student.shift_name,
              start_time: student.start_time,
              end_time: student.end_time
            }
          : null,
        current_payment: currentMonthPayment || {
          month,
          year,
          status: 'pending',
          amount: student.monthly_fee
        },
        payment_history: paymentHistory.slice(0, 5) // Last 5 payments
      };

      return ApiResponse.success(res, dashboard, 'Dashboard data fetched successfully');
    } catch (error) {
      logger.error('Get student dashboard error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new DashboardController();