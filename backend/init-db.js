const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database/abhyasika.db');
const schemaPath = path.join(__dirname, '../database/schema_sqlite.sql');
const seedsPath = path.join(__dirname, '../database/seeds_sqlite.sql');

console.log('Initializing SQLite database...');

// Create database connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  } else {
    console.log('✅ SQLite database connected successfully');
  }
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

// Function to execute SQL file
function executeSqlFile(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, sql) => {
    if (err) {
      console.error(`❌ Error reading ${filePath}:`, err.message);
      return callback(err);
    }

    // Split SQL into individual statements
    const statements = sql.split(';').filter(stmt => stmt.trim().length > 0);

    let completed = 0;
    const total = statements.length;

    statements.forEach((statement, index) => {
      db.run(statement.trim(), (err) => {
        if (err) {
          console.error(`❌ Error executing statement ${index + 1}:`, err.message);
          console.error('Statement:', statement.trim());
          return callback(err);
        }

        completed++;
        if (completed === total) {
          console.log(`✅ Executed ${total} statements from ${path.basename(filePath)}`);
          callback(null);
        }
      });
    });
  });
}

// Execute schema first, then seeds
executeSqlFile(schemaPath, (err) => {
  if (err) {
    console.error('❌ Schema execution failed');
    db.close();
    process.exit(1);
  }

  executeSqlFile(seedsPath, (err) => {
    if (err) {
      console.error('❌ Seeds execution failed');
      db.close();
      process.exit(1);
    }

    console.log('✅ Database initialized successfully!');
    db.close((err) => {
      if (err) {
        console.error('❌ Error closing database:', err.message);
      } else {
        console.log('✅ Database connection closed');
      }
      process.exit(0);
    });
  });
});
