const Student = require('../models/Student');
const Seat = require('../models/Seat');
const { hashPassword } = require('../utils/encryption');
const { STUDENT_STATUS } = require('../config/constants');

class StudentService {
  /**
   * Create new student
   */
  async createStudent(studentData) {
    // Check if email already exists
    const existingStudent = await Student.findByEmail(studentData.email);
    if (existingStudent) {
      throw new Error('Email already registered');
    }

    // Hash password
    const password_hash = await hashPassword(studentData.password);

    // Check seat availability if seat is assigned
    if (studentData.seat_id) {
      const seat = await Seat.findById(studentData.seat_id);
      if (!seat) {
        throw new Error('Invalid seat');
      }
      if (seat.is_occupied) {
        throw new Error('Seat is already occupied');
      }
    }

    // Determine status
    let status = STUDENT_STATUS.WAITING;
    if (studentData.seat_id && studentData.shift_id) {
      status = STUDENT_STATUS.ACTIVE;
    }

    // Create student
    const studentId = await Student.create({
      ...studentData,
      password_hash,
      status
    });

    return await Student.findById(studentId);
  }

  /**
   * Update student
   */
  async updateStudent(id, updateData) {
    const student = await Student.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }

    // If updating seat, check availability
    if (updateData.seat_id && updateData.seat_id !== student.seat_id) {
      const seat = await Seat.findById(updateData.seat_id);
      if (!seat) {
        throw new Error('Invalid seat');
      }
      if (seat.is_occupied) {
        throw new Error('Seat is already occupied');
      }
    }

    // Update status if seat and shift are assigned
    if (updateData.seat_id && (updateData.shift_id || student.shift_id)) {
      updateData.status = STUDENT_STATUS.ACTIVE;
    }

    await Student.update(id, updateData);
    return await Student.findById(id);
  }

  /**
   * Delete student (soft delete)
   */
  async deleteStudent(id) {
    const student = await Student.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }

    return await Student.delete(id);
  }

  /**
   * Get student by ID
   */
  async getStudentById(id) {
    const student = await Student.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }
    
    // Remove password
    delete student.password_hash;
    return student;
  }

  /**
   * Get all students with filters
   */
  async getAllStudents(filters, page, limit) {
    const result = await Student.findAll(filters, page, limit);
    
    // Remove passwords
    result.data.forEach(student => delete student.password_hash);
    
    return result;
  }

  /**
   * Allocate seat to student from waiting list
   */
  async allocateSeat(studentId, seatId, shiftId) {
    const student = await Student.findById(studentId);
    if (!student) {
      throw new Error('Student not found');
    }

    const seat = await Seat.findById(seatId);
    if (!seat || seat.is_occupied) {
      throw new Error('Seat not available');
    }

    await Student.update(studentId, {
      seat_id: seatId,
      shift_id: shiftId,
      status: STUDENT_STATUS.ACTIVE
    });

    return await Student.findById(studentId);
  }

  /**
   * Get waiting list
   */
  async getWaitingList() {
    return await Student.getWaitingList();
  }

  /**
   * Get student statistics
   */
  async getStatistics() {
    const statusCounts = await Student.countByStatus();
    const seatStats = await Seat.getOccupancyStats();

    const stats = {
      total: 0,
      active: 0,
      inactive: 0,
      waiting: 0,
      ...seatStats
    };

    statusCounts.forEach(item => {
      stats[item.status] = item.count;
      stats.total += item.count;
    });

    return stats;
  }
}

module.exports = new StudentService();