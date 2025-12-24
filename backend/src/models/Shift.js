const db = require('../config/database');

class Shift {
  /**
   * Find shift by ID
   */
  static async findById(id) {
    const [rows] = await db.query(
      'SELECT * FROM shifts WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Create new shift
   */
  static async create(shiftData) {
    const { name, start_time, end_time } = shiftData;
    const [result] = await db.query(
      'INSERT INTO shifts (name, start_time, end_time) VALUES (?, ?, ?)',
      [name, start_time, end_time]
    );
    return result.insertId;
  }

  /**
   * Update shift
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
      `UPDATE shifts SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  /**
   * Get all shifts
   */
  static async findAll(activeOnly = false) {
    let query = 'SELECT * FROM shifts';
    if (activeOnly) {
      query += ' WHERE is_active = TRUE';
    }
    query += ' ORDER BY start_time ASC';

    const [rows] = await db.query(query);
    return rows;
  }

  /**
   * Delete shift
   */
  static async delete(id) {
    const [result] = await db.query(
      'UPDATE shifts SET is_active = FALSE WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Shift;