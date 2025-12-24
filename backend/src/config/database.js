const sqlite3 = require('sqlite3').verbose();
const path = require('path');

/**
 * Database Configuration
 */
const dbPath = path.join(__dirname, '../../../database/abhyasika.db');

/**
 * Create database connection
 */
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
  } else {
    console.log('✅ SQLite database connected successfully');
  }
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

/**
 * Create connection pool (for compatibility)
 */
const pool = {
  getConnection: async () => {
    return db;
  },
  execute: async (sql, params = []) => {
    return new Promise((resolve, reject) => {
      // Check if it's a SELECT query
      if (sql.trim().toUpperCase().startsWith('SELECT')) {
        db.all(sql, params, (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve([rows]);
          }
        });
      } else {
        // For INSERT, UPDATE, DELETE
        db.run(sql, params, function(err) {
          if (err) {
            reject(err);
          } else {
            // For INSERT, return the lastID
            resolve([{ insertId: this.lastID, affectedRows: this.changes }]);
          }
        });
      }
    });
  }
};

/**
 * Test database connection
 */
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
};

/**
 * Execute a query
 */
const query = async (sql, params = []) => {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Query error:', error);
    throw error;
  }
};

/**
 * Get a connection from the pool
 */
const getConnection = async () => {
  return await pool.getConnection();
};

module.exports = {
  pool,
  query,
  getConnection,
  testConnection
};