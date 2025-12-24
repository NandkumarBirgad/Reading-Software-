const db = require('../config/database');

class AuditLog {
  /**
   * Create audit log entry
   */
  static async create(logData) {
    const { user_id, user_type, action, entity_type, entity_id, details, ip_address } = logData;
    
    const [result] = await db.query(
      `INSERT INTO audit_logs 
       (user_id, user_type, action, entity_type, entity_id, details, ip_address) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user_id, user_type, action, entity_type, entity_id, JSON.stringify(details), ip_address]
    );
    return result.insertId;
  }

  /**
   * Get audit logs with filters
   */
  static async findAll(filters = {}, page = 1, limit = 50) {
    let query = 'SELECT * FROM audit_logs WHERE 1=1';
    const params = [];

    if (filters.user_id) {
      query += ' AND user_id = ?';
      params.push(filters.user_id);
    }

    if (filters.user_type) {
      query += ' AND user_type = ?';
      params.push(filters.user_type);
    }

    if (filters.action) {
      query += ' AND action = ?';
      params.push(filters.action);
    }

    if (filters.entity_type) {
      query += ' AND entity_type = ?';
      params.push(filters.entity_type);
    }

    if (filters.from_date) {
      query += ' AND DATE(created_at) >= ?';
      params.push(filters.from_date);
    }

    if (filters.to_date) {
      query += ' AND DATE(created_at) <= ?';
      params.push(filters.to_date);
    }

    // Count total
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
    const [countResult] = await db.query(countQuery, params);
    const total = countResult[0].total;

    // Pagination
    const offset = (page - 1) * limit;
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await db.query(query, params);

    // Parse JSON details
    rows.forEach(row => {
      if (row.details) {
        row.details = JSON.parse(row.details);
      }
    });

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
}

module.exports = AuditLog;