const db = require('../config/database');

class Seat {
  /**
   * Find seat by ID
   */
  static async findById(id) {
    const [rows] = await db.query(
      'SELECT * FROM seats WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Find seat by seat number
   */
  static async findBySeatNumber(seatNumber) {
    const [rows] = await db.query(
      'SELECT * FROM seats WHERE seat_number = ?',
      [seatNumber]
    );
    return rows[0] || null;
  }

  /**
   * Create new seat
   */
  static async create(seatNumber) {
    const [result] = await db.query(
      'INSERT INTO seats (seat_number) VALUES (?)',
      [seatNumber]
    );
    return result.insertId;
  }

  /**
   * Update seat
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
      `UPDATE seats SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  /**
   * Get all seats
   */
  static async findAll(filters = {}) {
    let query = 'SELECT * FROM seats WHERE 1=1';
    const params = [];

    if (filters.is_occupied !== undefined) {
      query += ' AND is_occupied = ?';
      params.push(filters.is_occupied);
    }

    if (filters.is_active !== undefined) {
      query += ' AND is_active = ?';
      params.push(filters.is_active);
    }

    query += ' ORDER BY seat_number ASC';
    const [rows] = await db.query(query, params);
    return rows;
  }

  /**
   * Get available seats count
   */
  static async getAvailableCount() {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM seats WHERE is_occupied = FALSE AND is_active = TRUE'
    );
    return rows[0].count;
  }

  /**
   * Get seat occupancy statistics
   */
  static async getOccupancyStats() {
    const [rows] = await db.query(
      `SELECT 
         COUNT(*) as total_seats,
         SUM(CASE WHEN is_occupied = TRUE THEN 1 ELSE 0 END) as occupied_seats,
         SUM(CASE WHEN is_occupied = FALSE THEN 1 ELSE 0 END) as available_seats
       FROM seats 
       WHERE is_active = TRUE`
    );
    return rows[0];
  }
}

module.exports = Seat;