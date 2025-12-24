-- Abhyasika Database Schema (SQLite Version)
-- Converted from MySQL schema for development purposes

-- Enable foreign keys
PRAGMA foreign_keys = ON;

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  is_active BOOLEAN DEFAULT 1,
  last_login DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  seat_id INTEGER NULL,
  shift_id INTEGER NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  enrollment_date DATE,
  photo_path VARCHAR(500),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE SET NULL,
  FOREIGN KEY (shift_id) REFERENCES shifts(id) ON DELETE SET NULL
);

-- Seats table
CREATE TABLE IF NOT EXISTS seats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seat_number VARCHAR(10) NOT NULL UNIQUE,
  room VARCHAR(50) NOT NULL,
  is_occupied BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Shifts table
CREATE TABLE IF NOT EXISTS shifts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(100) NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_date DATE NOT NULL,
  payment_method TEXT DEFAULT 'cash' CHECK (payment_method IN ('cash', 'card', 'online', 'bank_transfer')),
  transaction_id VARCHAR(255),
  month INTEGER NOT NULL,
  year INTEGER NOT NULL,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Notices table
CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  is_active BOOLEAN DEFAULT 1,
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE CASCADE
);

-- Audit logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('admin', 'student')),
  action VARCHAR(255) NOT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id INTEGER NULL,
  old_values TEXT,
  new_values TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);
CREATE INDEX IF NOT EXISTS idx_students_seat_id ON students(seat_id);
CREATE INDEX IF NOT EXISTS idx_students_shift_id ON students(shift_id);
CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);
CREATE INDEX IF NOT EXISTS idx_payments_student_id ON payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_date ON payments(payment_date);
CREATE INDEX IF NOT EXISTS idx_payments_month_year ON payments(month, year);
CREATE INDEX IF NOT EXISTS idx_notices_created_by ON notices(created_by);
CREATE INDEX IF NOT EXISTS idx_notices_active ON notices(is_active);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

-- Views
CREATE VIEW IF NOT EXISTS v_active_students AS
SELECT
  s.*,
  st.seat_number,
  sh.name as shift_name,
  sh.start_time,
  sh.end_time
FROM students s
LEFT JOIN seats st ON s.seat_id = st.id
LEFT JOIN shifts sh ON s.shift_id = sh.id
WHERE s.status = 'active';

CREATE VIEW IF NOT EXISTS v_payment_summary AS
SELECT
  strftime('%Y-%m', payment_date) as month_year,
  COUNT(*) as total_payments,
  SUM(amount) as total_amount,
  AVG(amount) as avg_amount
FROM payments
GROUP BY strftime('%Y-%m', payment_date)
ORDER BY month_year DESC;

CREATE VIEW IF NOT EXISTS v_seat_statistics AS
SELECT
  COUNT(*) as total_seats,
  SUM(CASE WHEN is_occupied = 1 THEN 1 ELSE 0 END) as occupied_seats,
  SUM(CASE WHEN is_occupied = 0 THEN 1 ELSE 0 END) as available_seats,
  ROUND((SUM(CASE WHEN is_occupied = 1 THEN 1 ELSE 0 END) * 100.0) / COUNT(*), 2) as occupancy_rate
FROM seats;

CREATE VIEW IF NOT EXISTS v_current_month_payment_status AS
SELECT
  s.id,
  s.student_id,
  s.name,
  s.email,
  CASE
    WHEN EXISTS(
      SELECT 1 FROM payments p
      WHERE p.student_id = s.id
      AND p.month = strftime('%m', 'now')
      AND p.year = strftime('%Y', 'now')
    ) THEN 'paid'
    ELSE 'unpaid'
  END as payment_status,
  (
    SELECT p.payment_date
    FROM payments p
    WHERE p.student_id = s.id
    AND p.month = strftime('%m', 'now')
    AND p.year = strftime('%Y', 'now')
    ORDER BY p.payment_date DESC
    LIMIT 1
  ) as last_payment_date
FROM students s
WHERE s.status = 'active';

-- Triggers
CREATE TRIGGER IF NOT EXISTS trg_update_seat_occupancy_insert
AFTER INSERT ON students
WHEN NEW.seat_id IS NOT NULL
BEGIN
  UPDATE seats SET is_occupied = 1, updated_at = CURRENT_TIMESTAMP WHERE id = NEW.seat_id;
END;

CREATE TRIGGER IF NOT EXISTS trg_update_seat_occupancy_update
AFTER UPDATE ON students
WHEN OLD.seat_id != NEW.seat_id OR (OLD.seat_id IS NULL AND NEW.seat_id IS NOT NULL) OR (OLD.seat_id IS NOT NULL AND NEW.seat_id IS NULL)
BEGIN
  -- Free old seat
  UPDATE seats SET is_occupied = 0, updated_at = CURRENT_TIMESTAMP WHERE id = OLD.seat_id;
  -- Occupy new seat
  UPDATE seats SET is_occupied = 1, updated_at = CURRENT_TIMESTAMP WHERE id = NEW.seat_id;
END;

CREATE TRIGGER IF NOT EXISTS trg_update_seat_occupancy_delete
AFTER DELETE ON students
WHEN OLD.seat_id IS NOT NULL
BEGIN
  UPDATE seats SET is_occupied = 0, updated_at = CURRENT_TIMESTAMP WHERE id = OLD.seat_id;
END;

CREATE TRIGGER IF NOT EXISTS trg_prevent_last_admin_delete
BEFORE DELETE ON admins
WHEN (SELECT COUNT(*) FROM admins) <= 1
BEGIN
  SELECT RAISE(ABORT, 'Cannot delete the last admin user');
END;

CREATE TRIGGER IF NOT EXISTS trg_validate_payment_date
BEFORE INSERT ON payments
WHEN NEW.payment_date > date('now')
BEGIN
  SELECT RAISE(ABORT, 'Payment date cannot be in the future');
END;

-- Functions (SQLite doesn't support stored functions like MySQL, so we'll implement them as views or handle in application code)
