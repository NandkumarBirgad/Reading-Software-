const db = require('../config/database');

class Student {
  static async findById(id) {
    const [rows] = await db.query(
      `SELECT s.*, seat.seat_number, shift.name as shift_name
       FROM students s
       LEFT JOIN seats seat ON s.seat_id = seat.id
       LEFT JOIN shifts shift ON s.shift_id = shift.id
       WHERE s.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  static async findByEmail(email) {
    const [rows] = await db.query(
      'SELECT * FROM students WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  static async findByStudentId(studentId) {
    const [rows] = await db.query(
      'SELECT * FROM students WHERE student_id = ?',
      [studentId]
    );
    return rows[0] || null;
  }

  static async create(studentData) {
    const {
      student_id, email, password, name, phone, address,
      seat_id, shift_id, status, enrollment_date
    } = studentData;

    const [result] = await db.execute(
      `INSERT INTO students
       (student_id, email, password, name, phone, address, seat_id, shift_id, status, enrollment_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [student_id, email, password, name, phone, address, seat_id, shift_id, status || 'active', enrollment_date]
    );
    return result.insertId;
  }

  static async update(id, updateData) {
    const fields = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    if (!fields.length) return false;

    values.push(id);
    const [result] = await db.execute(
      `UPDATE students SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await db.execute(
      'UPDATE students SET status = ? WHERE id = ?',
      ['inactive', id]
    );
    return result.affectedRows > 0;
  }

  static async findAll(filters = {}) {
    let sql = `SELECT s.*, seat.seat_number, shift.name as shift_name
               FROM students s
               LEFT JOIN seats seat ON s.seat_id = seat.id
               LEFT JOIN shifts shift ON s.shift_id = shift.id`;
    const params = [];
    const conditions = [];

    if (filters.status) {
      conditions.push('s.status = ?');
      params.push(filters.status);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    sql += ' ORDER BY s.created_at DESC';

    const [rows] = await db.query(sql, params);
    return rows;
  }
}

module.exports = Student;
