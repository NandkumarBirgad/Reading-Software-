const studentService = require('../services/student.service');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { HTTP_STATUS, AUDIT_ACTIONS } = require('../config/constants');

class StudentController {
  /**
   * Create new student
   */
  async createStudent(req, res, next) {
    try {
      const student = await studentService.createStudent(req.body);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.CREATE,
        'student',
        student.id,
        { student_name: student.name },
        req.ip
      );

      logger.info(`Student created: ${student.name} (${student.email})`);

      return ApiResponse.success(
        res,
        student,
        'Student created successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      logger.error('Create student error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get all students
   */
  async getAllStudents(req, res, next) {
    try {
      const { status, search, page, limit } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (search) filters.search = search;

      const result = await studentService.getAllStudents(
        filters,
        parseInt(page),
        parseInt(limit)
      );

      return ApiResponse.success(res, result, 'Students fetched successfully');
    } catch (error) {
      logger.error('Get students error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get student by ID
   */
  async getStudentById(req, res, next) {
    try {
      const { id } = req.params;
      const student = await studentService.getStudentById(id);

      return ApiResponse.success(res, student, 'Student fetched successfully');
    } catch (error) {
      logger.error('Get student error:', error);
      return ApiResponse.error(res, error.message, 404);
    }
  }

  /**
   * Update student
   */
  async updateStudent(req, res, next) {
    try {
      const { id } = req.params;
      const student = await studentService.updateStudent(id, req.body);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'student',
        student.id,
        { updates: req.body },
        req.ip
      );

      logger.info(`Student updated: ${id}`);

      return ApiResponse.success(res, student, 'Student updated successfully');
    } catch (error) {
      logger.error('Update student error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Delete student
   */
  async deleteStudent(req, res, next) {
    try {
      const { id } = req.params;
      await studentService.deleteStudent(id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.DELETE,
        'student',
        id,
        {},
        req.ip
      );

      logger.info(`Student deleted: ${id}`);

      return ApiResponse.success(res, null, 'Student deleted successfully');
    } catch (error) {
      logger.error('Delete student error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get waiting list
   */
  async getWaitingList(req, res, next) {
    try {
      const waitingList = await studentService.getWaitingList();

      return ApiResponse.success(res, waitingList, 'Waiting list fetched successfully');
    } catch (error) {
      logger.error('Get waiting list error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Allocate seat to student
   */
  async allocateSeat(req, res, next) {
    try {
      const { student_id, seat_id, shift_id } = req.body;

      const student = await studentService.allocateSeat(student_id, seat_id, shift_id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'student',
        student_id,
        { allocated_seat: seat_id, shift: shift_id },
        req.ip
      );

      logger.info(`Seat allocated: Student ${student_id} -> Seat ${seat_id}`);

      return ApiResponse.success(res, student, 'Seat allocated successfully');
    } catch (error) {
      logger.error('Allocate seat error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get student statistics
   */
  async getStatistics(req, res, next) {
    try {
      const stats = await studentService.getStatistics();

      return ApiResponse.success(res, stats, 'Statistics fetched successfully');
    } catch (error) {
      logger.error('Get statistics error:', error);
      return ApiResponse.error(res, error.message);
    }
  }
}

module.exports = new StudentController();