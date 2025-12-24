const db = require('../config/database');

class Admin {
  static async findById(id) {
    const [rows] = await db.query(
      'SELECT id, email, name, phone, is_active, created_at FROM admins WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async findByEmail(email) {
    const [rows] = await db.query(
      'SELECT * FROM admins WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  static async create(adminData) {
    const { email, password_hash, name, phone } = adminData;
    const [result] = await db.query(
      'INSERT INTO admins (email, password_hash, name, phone) VALUES (?, ?, ?, ?)',
      [email, password_hash, name, phone]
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
    const [result] = await db.query(
      `UPDATE admins SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async findAll() {
    const [rows] = await db.query(
      'SELECT id, email, name, phone, is_active, created_at FROM admins ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = Admin;
