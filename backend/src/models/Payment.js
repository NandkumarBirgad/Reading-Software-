const db = require('../config/database');

class Payment {
  /**
   * Find payment by ID
   */
  static async findById(id) {
    const [rows] = await db.query(
      `SELECT p.*, 
              s.name as student_name,
              s.email as student_email,
              a.name as created_by_name
       FROM payments p
       JOIN students s ON p.student_id = s.id
       JOIN admins a ON p.created_by = a.id
       WHERE p.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Create new payment
   */
  static async create(paymentData) {
    const {
      student_id, amount, payment_date, payment_month,
      payment_year, payment_mode, status, remarks, created_by
    } = paymentData;

    const [result] = await db.query(
      `INSERT INTO payments 
       (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, remarks, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, remarks, created_by]
    );
    return result.insertId;
  }

  /**
   * Update payment
   */
  static async update(id, updateData) {
    const fields = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    if (fields.length === 0) return false;

    values.push(id);
    const [result] = await db.query(
      `UPDATE payments SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  /**
   * Get all payments with filters and pagination
   */
  static async findAll(filters = {}, page = 1, limit = 10) {
    let query = `
      SELECT p.*,
             s.name as student_name,
             s.email as student_email,
             a.name as created_by_name
      FROM payments p
      JOIN students s ON p.student_id = s.id
      JOIN admins a ON p.created_by = a.id
      WHERE 1=1
    `;
    const params = [];

    // Apply filters
    if (filters.student_id) {
      query += ' AND p.student_id = ?';
      params.push(filters.student_id);
    }

    if (filters.status) {
      query += ' AND p.status = ?';
      params.push(filters.status);
    }

    if (filters.payment_month) {
      query += ' AND p.payment_month = ?';
      params.push(filters.payment_month);
    }

    if (filters.payment_year) {
      query += ' AND p.payment_year = ?';
      params.push(filters.payment_year);
    }

    if (filters.from_date) {
      query += ' AND p.payment_date >= ?';
      params.push(filters.from_date);
    }

    if (filters.to_date) {
      query += ' AND p.payment_date <= ?';
      params.push(filters.to_date);
    }

    // Count total records
    const countQuery = query.replace(/SELECT p\.\*.*FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await db.query(countQuery, params);
    const total = countResult[0].total;

    // Add pagination
    const offset = (page - 1) * limit;
    query += ' ORDER BY p.payment_date DESC, p.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await db.query(query, params);

    return {
      data: rows,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get payment by student and month/year
   */
  static async findByStudentAndMonth(studentId, month, year) {
    const [rows] = await db.query(
      `SELECT * FROM payments 
       WHERE student_id = ? AND payment_month = ? AND payment_year = ?`,
      [studentId, month, year]
    );
    return rows[0] || null;
  }

  /**
   * Get student payment history
   */
  static async getStudentHistory(studentId) {
    const [rows] = await db.query(
      `SELECT * FROM payments 
       WHERE student_id = ? 
       ORDER BY payment_year DESC, payment_month DESC`,
      [studentId]
    );
    return rows;
  }

  /**
   * Get monthly collection summary
   */
  static async getMonthlyCollection(month, year) {
    const [rows] = await db.query(
      `SELECT 
         COUNT(*) as total_payments,
         SUM(amount) as total_amount,
         SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as paid_amount,
         SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as pending_amount,
         SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END) as overdue_amount,
         SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid_count,
         SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_count,
         SUM(CASE WHEN status = 'overdue' THEN 1 ELSE 0 END) as overdue_count
       FROM payments
       WHERE payment_month = ? AND payment_year = ?`,
      [month, year]
    );
    return rows[0];
  }

  /**
   * Get overdue payments
   */
  static async getOverduePayments() {
    const [rows] = await db.query(
      `SELECT p.*,
              s.name as student_name,
              s.email as student_email,
              s.phone as student_phone
       FROM payments p
       JOIN students s ON p.student_id = s.id
       WHERE p.status = 'overdue'
       ORDER BY p.payment_year DESC, p.payment_month DESC`
    );
    return rows;
  }

  /**
   * Delete payment
   */
  static async delete(id) {
    const [result] = await db.query(
      'DELETE FROM payments WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Payment;