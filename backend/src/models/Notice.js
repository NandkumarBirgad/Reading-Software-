const db = require('../config/database');

class Notice {
  /**
   * Find notice by ID
   */
  static async findById(id) {
    const [rows] = await db.query(
      `SELECT n.*, a.name as created_by_name
       FROM notices n
       JOIN admins a ON n.created_by = a.id
       WHERE n.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Create new notice
   */
  static async create(noticeData) {
    const { title, content, target_audience, created_by } = noticeData;
    const [result] = await db.query(
      'INSERT INTO notices (title, content, target_audience, created_by) VALUES (?, ?, ?, ?)',
      [title, content, target_audience, created_by]
    );
    return result.insertId;
  }

  /**
   * Update notice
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
      `UPDATE notices SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  /**
   * Get all notices with filters
   */
  static async findAll(filters = {}, page = 1, limit = 10) {
    let query = `
      SELECT n.*, a.name as created_by_name
      FROM notices n
      JOIN admins a ON n.created_by = a.id
      WHERE 1=1
    `;
    const params = [];

    if (filters.target_audience) {
      query += ' AND (n.target_audience = ? OR n.target_audience = ?)';
      params.push(filters.target_audience, 'all');
    }

    if (filters.is_active !== undefined) {
      query += ' AND n.is_active = ?';
      params.push(filters.is_active);
    }

    // Count total records
    const countQuery = query.replace(/SELECT n\.\*.*FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await db.query(countQuery, params);
    const total = countResult[0].total;

    // Add pagination
    const offset = (page - 1) * limit;
    query += ' ORDER BY n.created_at DESC LIMIT ? OFFSET ?';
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
   * Delete notice
   */
  static async delete(id) {
    const [result] = await db.query(
      'DELETE FROM notices WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}


