-- =============================================================================
-- ABHYASIKA MANAGEMENT SYSTEM - DATABASE SCHEMA
-- Version: 1.0
-- Description: Complete database schema for study room management
-- =============================================================================

-- Drop database if exists (BE CAREFUL IN PRODUCTION)
-- DROP DATABASE IF EXISTS abhyasika_db;

-- Create database
CREATE DATABASE IF NOT EXISTS abhyasika_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE abhyasika_db;

-- =============================================================================
-- TABLE: admins
-- Purpose: Store admin user credentials and information
-- =============================================================================
CREATE TABLE admins (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Admin users table';

-- =============================================================================
-- TABLE: seats
-- Purpose: Manage study room seats
-- =============================================================================
CREATE TABLE seats (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    seat_number VARCHAR(10) NOT NULL UNIQUE,
    is_occupied BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_seat_number (seat_number),
    INDEX idx_is_occupied (is_occupied),
    INDEX idx_is_active (is_active),
    INDEX idx_status (is_occupied, is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Study room seats table';

-- =============================================================================
-- TABLE: shifts
-- Purpose: Define time slots for study sessions
-- =============================================================================
CREATE TABLE shifts (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_is_active (is_active),
    INDEX idx_timings (start_time, end_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Study session time slots';

-- =============================================================================
-- TABLE: students
-- Purpose: Store student information and seat allocation
-- =============================================================================
CREATE TABLE students (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT,
    seat_id INT UNSIGNED,
    shift_id INT UNSIGNED,
    monthly_fee DECIMAL(10, 2) NOT NULL,
    joining_date DATE NOT NULL,
    status ENUM('active', 'inactive', 'waiting') DEFAULT 'waiting',
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE SET NULL,
    FOREIGN KEY (shift_id) REFERENCES shifts(id) ON DELETE SET NULL,
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status),
    INDEX idx_is_deleted (is_deleted),
    INDEX idx_seat_id (seat_id),
    INDEX idx_shift_id (shift_id),
    INDEX idx_active_students (status, is_deleted),
    INDEX idx_joining_date (joining_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Student information and allocations';

-- =============================================================================
-- TABLE: payments
-- Purpose: Track all payment transactions
-- =============================================================================
CREATE TABLE payments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    student_id INT UNSIGNED NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_month TINYINT NOT NULL, -- 1-12
    payment_year YEAR NOT NULL,
    payment_mode ENUM('cash', 'upi', 'online', 'card') NOT NULL,
    status ENUM('paid', 'pending', 'overdue') DEFAULT 'paid',
    remarks TEXT,
    created_by INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES admins(id),
    INDEX idx_student_id (student_id),
    INDEX idx_payment_date (payment_date),
    INDEX idx_payment_month_year (payment_month, payment_year),
    INDEX idx_status (status),
    INDEX idx_created_by (created_by),
    INDEX idx_student_month (student_id, payment_month, payment_year),
    UNIQUE KEY unique_student_month_year (student_id, payment_month, payment_year),
    CONSTRAINT chk_payment_month CHECK (payment_month BETWEEN 1 AND 12),
    CONSTRAINT chk_payment_amount CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Payment transactions and history';

-- =============================================================================
-- TABLE: notices
-- Purpose: Manage announcements and notices
-- =============================================================================
CREATE TABLE notices (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    target_audience ENUM('all', 'students', 'admins') DEFAULT 'all',
    is_active BOOLEAN DEFAULT TRUE,
    created_by INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id),
    INDEX idx_target_audience (target_audience),
    INDEX idx_is_active (is_active),
    INDEX idx_created_at (created_at),
    INDEX idx_active_notices (is_active, target_audience, created_at),
    FULLTEXT idx_title_content (title, content)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Announcements and notices board';

-- =============================================================================
-- TABLE: audit_logs
-- Purpose: Track all important system actions for security and debugging
-- =============================================================================
CREATE TABLE audit_logs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    user_type ENUM('admin', 'student') NOT NULL,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INT UNSIGNED,
    details JSON,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id_type (user_id, user_type),
    INDEX idx_action (action),
    INDEX idx_entity (entity_type, entity_id),
    INDEX idx_created_at (created_at),
    INDEX idx_audit_search (user_type, action, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='System audit trail for security';

-- =============================================================================
-- VIEWS
-- =============================================================================

-- View: Active students with complete information
CREATE OR REPLACE VIEW v_active_students AS
SELECT 
    s.id,
    s.name,
    s.email,
    s.phone,
    s.address,
    s.monthly_fee,
    s.joining_date,
    s.status,
    seat.seat_number,
    seat.is_occupied as seat_is_occupied,
    shift.name as shift_name,
    shift.start_time,
    shift.end_time,
    s.created_at,
    s.updated_at
FROM students s
LEFT JOIN seats seat ON s.seat_id = seat.id
LEFT JOIN shifts shift ON s.shift_id = shift.id
WHERE s.is_deleted = FALSE AND s.status = 'active';

-- View: Payment summary by month and year
CREATE OR REPLACE VIEW v_payment_summary AS
SELECT 
    payment_year,
    payment_month,
    COUNT(*) as total_payments,
    SUM(amount) as total_amount,
    SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid_count,
    SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as paid_amount,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_count,
    SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as pending_amount,
    SUM(CASE WHEN status = 'overdue' THEN 1 ELSE 0 END) as overdue_count,
    SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END) as overdue_amount
FROM payments
GROUP BY payment_year, payment_month
ORDER BY payment_year DESC, payment_month DESC;

-- View: Seat occupancy statistics
CREATE OR REPLACE VIEW v_seat_statistics AS
SELECT 
    COUNT(*) as total_seats,
    SUM(CASE WHEN is_active = TRUE THEN 1 ELSE 0 END) as active_seats,
    SUM(CASE WHEN is_active = TRUE AND is_occupied = TRUE THEN 1 ELSE 0 END) as occupied_seats,
    SUM(CASE WHEN is_active = TRUE AND is_occupied = FALSE THEN 1 ELSE 0 END) as available_seats,
    ROUND((SUM(CASE WHEN is_active = TRUE AND is_occupied = TRUE THEN 1 ELSE 0 END) * 100.0) / 
          NULLIF(SUM(CASE WHEN is_active = TRUE THEN 1 ELSE 0 END), 0), 2) as occupancy_percentage
FROM seats;

-- View: Student payment status for current month
CREATE OR REPLACE VIEW v_current_month_payment_status AS
SELECT 
    s.id as student_id,
    s.name as student_name,
    s.email as student_email,
    s.phone as student_phone,
    s.monthly_fee,
    s.status as student_status,
    MONTH(CURDATE()) as current_month,
    YEAR(CURDATE()) as current_year,
    p.id as payment_id,
    p.amount as payment_amount,
    p.payment_date,
    p.payment_mode,
    COALESCE(p.status, 'pending') as payment_status,
    CASE 
        WHEN p.status = 'paid' THEN 'Up to date'
        WHEN p.status IS NULL THEN 'Not paid'
        ELSE 'Pending'
    END as payment_description
FROM students s
LEFT JOIN payments p ON s.id = p.student_id 
    AND p.payment_month = MONTH(CURDATE()) 
    AND p.payment_year = YEAR(CURDATE())
WHERE s.status = 'active' AND s.is_deleted = FALSE;

-- =============================================================================
-- STORED PROCEDURES
-- =============================================================================

-- Procedure: Get students with overdue payments
DELIMITER //

CREATE PROCEDURE sp_get_overdue_students(
    IN target_month INT, 
    IN target_year INT
)
BEGIN
    SELECT 
        s.id,
        s.name,
        s.email,
        s.phone,
        s.monthly_fee,
        COALESCE(p.status, 'pending') as payment_status,
        p.payment_date,
        DATEDIFF(CURDATE(), CONCAT(target_year, '-', LPAD(target_month, 2, '0'), '-01')) as days_overdue
    FROM students s
    LEFT JOIN payments p ON s.id = p.student_id 
        AND p.payment_month = target_month 
        AND p.payment_year = target_year
    WHERE s.status = 'active' 
        AND s.is_deleted = FALSE
        AND (p.status IS NULL OR p.status IN ('pending', 'overdue'))
    ORDER BY days_overdue DESC, s.name ASC;
END //

-- Procedure: Get monthly revenue report
CREATE PROCEDURE sp_monthly_revenue_report(
    IN report_month INT,
    IN report_year INT
)
BEGIN
    SELECT 
        DATE_FORMAT(payment_date, '%Y-%m-%d') as date,
        COUNT(*) as transactions,
        SUM(amount) as daily_total,
        GROUP_CONCAT(CONCAT(s.name, ' (', p.payment_mode, ')') SEPARATOR ', ') as details
    FROM payments p
    JOIN students s ON p.student_id = s.id
    WHERE p.payment_month = report_month 
        AND p.payment_year = report_year
        AND p.status = 'paid'
    GROUP BY DATE(payment_date)
    ORDER BY payment_date ASC;
END //

-- Procedure: Allocate seat to student
CREATE PROCEDURE sp_allocate_seat(
    IN p_student_id INT,
    IN p_seat_id INT,
    IN p_shift_id INT
)
BEGIN
    DECLARE seat_occupied BOOLEAN;
    
    -- Check if seat is already occupied
    SELECT is_occupied INTO seat_occupied FROM seats WHERE id = p_seat_id;
    
    IF seat_occupied THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Seat is already occupied';
    ELSE
        -- Update student
        UPDATE students 
        SET seat_id = p_seat_id, 
            shift_id = p_shift_id,
            status = 'active'
        WHERE id = p_student_id;
        
        -- Update seat
        UPDATE seats 
        SET is_occupied = TRUE 
        WHERE id = p_seat_id;
        
        SELECT 'Seat allocated successfully' as message;
    END IF;
END //

-- Procedure: Free seat allocation
CREATE PROCEDURE sp_free_seat(
    IN p_student_id INT
)
BEGIN
    DECLARE old_seat_id INT;
    
    -- Get current seat
    SELECT seat_id INTO old_seat_id FROM students WHERE id = p_student_id;
    
    IF old_seat_id IS NOT NULL THEN
        -- Update student
        UPDATE students 
        SET seat_id = NULL, 
            status = 'waiting'
        WHERE id = p_student_id;
        
        -- Update seat
        UPDATE seats 
        SET is_occupied = FALSE 
        WHERE id = old_seat_id;
        
        SELECT 'Seat freed successfully' as message;
    ELSE
        SELECT 'No seat was allocated' as message;
    END IF;
END //

-- Procedure: Generate monthly due list
CREATE PROCEDURE sp_generate_due_list(
    IN target_month INT,
    IN target_year INT
)
BEGIN
    SELECT 
        s.id as student_id,
        s.name,
        s.email,
        s.phone,
        s.monthly_fee,
        seat.seat_number,
        shift.name as shift_name,
        CASE 
            WHEN p.id IS NULL THEN 'Not Paid'
            WHEN p.status = 'pending' THEN 'Pending'
            WHEN p.status = 'overdue' THEN 'Overdue'
            ELSE 'Unknown'
        END as status,
        DATEDIFF(CURDATE(), CONCAT(target_year, '-', LPAD(target_month, 2, '0'), '-01')) as days_since_due
    FROM students s
    LEFT JOIN seats seat ON s.seat_id = seat.id
    LEFT JOIN shifts shift ON s.shift_id = shift.id
    LEFT JOIN payments p ON s.id = p.student_id 
        AND p.payment_month = target_month 
        AND p.payment_year = target_year
    WHERE s.status = 'active' 
        AND s.is_deleted = FALSE
        AND (p.status IS NULL OR p.status IN ('pending', 'overdue'))
    ORDER BY days_since_due DESC, s.name ASC;
END //

DELIMITER ;

-- =============================================================================
-- TRIGGERS
-- =============================================================================

-- Trigger: Update seat occupancy when student is assigned
DELIMITER //

CREATE TRIGGER trg_update_seat_occupancy_after_insert
AFTER INSERT ON students
FOR EACH ROW
BEGIN
    IF NEW.seat_id IS NOT NULL AND NEW.status = 'active' THEN
        UPDATE seats SET is_occupied = TRUE WHERE id = NEW.seat_id;
    END IF;
END //

CREATE TRIGGER trg_update_seat_occupancy_after_update
AFTER UPDATE ON students
FOR EACH ROW
BEGIN
    -- Free old seat if changed or student deactivated
    IF OLD.seat_id IS NOT NULL AND (OLD.seat_id != NEW.seat_id OR NEW.status != 'active' OR NEW.is_deleted = TRUE) THEN
        UPDATE seats SET is_occupied = FALSE WHERE id = OLD.seat_id;
    END IF;
    
    -- Occupy new seat if assigned and student is active
    IF NEW.seat_id IS NOT NULL AND NEW.status = 'active' AND NEW.is_deleted = FALSE THEN
        UPDATE seats SET is_occupied = TRUE WHERE id = NEW.seat_id;
    END IF;
END //

CREATE TRIGGER trg_update_seat_occupancy_after_delete
AFTER DELETE ON students
FOR EACH ROW
BEGIN
    IF OLD.seat_id IS NOT NULL THEN
        UPDATE seats SET is_occupied = FALSE WHERE id = OLD.seat_id;
    END IF;
END //

-- Trigger: Prevent deletion of admin if it's the last one
CREATE TRIGGER trg_prevent_last_admin_delete
BEFORE DELETE ON admins
FOR EACH ROW
BEGIN
    DECLARE admin_count INT;
    SELECT COUNT(*) INTO admin_count FROM admins WHERE is_active = TRUE;
    
    IF admin_count <= 1 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Cannot delete the last active admin';
    END IF;
END //

-- Trigger: Validate payment dates
CREATE TRIGGER trg_validate_payment_date
BEFORE INSERT ON payments
FOR EACH ROW
BEGIN
    IF NEW.payment_date > CURDATE() THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Payment date cannot be in the future';
    END IF;
END //

DELIMITER ;

-- =============================================================================
-- FUNCTIONS
-- =============================================================================

DELIMITER //

-- Function: Calculate student's total paid amount
CREATE FUNCTION fn_student_total_paid(p_student_id INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE total DECIMAL(10,2);
    
    SELECT COALESCE(SUM(amount), 0) INTO total
    FROM payments
    WHERE student_id = p_student_id AND status = 'paid';
    
    RETURN total;
END //

-- Function: Get available seats count
CREATE FUNCTION fn_available_seats_count()
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE count INT;
    
    SELECT COUNT(*) INTO count
    FROM seats
    WHERE is_occupied = FALSE AND is_active = TRUE;
    
    RETURN count;
END //

-- Function: Check if student has paid for a month
CREATE FUNCTION fn_has_paid_for_month(
    p_student_id INT,
    p_month INT,
    p_year INT
)
RETURNS BOOLEAN
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE payment_exists BOOLEAN;
    
    SELECT EXISTS(
        SELECT 1 FROM payments
        WHERE student_id = p_student_id
            AND payment_month = p_month
            AND payment_year = p_year
            AND status = 'paid'
    ) INTO payment_exists;
    
    RETURN payment_exists;
END //

DELIMITER ;

-- =============================================================================
-- EVENTS (For automated tasks)
-- =============================================================================

-- Enable event scheduler
SET GLOBAL event_scheduler = ON;

DELIMITER //

-- Event: Mark overdue payments (runs daily at midnight)
CREATE EVENT IF NOT EXISTS evt_mark_overdue_payments
ON SCHEDULE EVERY 1 DAY
STARTS CURRENT_DATE + INTERVAL 1 DAY
DO
BEGIN
    UPDATE payments
    SET status = 'overdue'
    WHERE status = 'pending'
        AND CONCAT(payment_year, '-', LPAD(payment_month, 2, '0'), '-01') < DATE_SUB(CURDATE(), INTERVAL 1 MONTH);
END //

-- Event: Clean old audit logs (runs monthly, keeps last 6 months)
CREATE EVENT IF NOT EXISTS evt_clean_old_audit_logs
ON SCHEDULE EVERY 1 MONTH
STARTS CURRENT_DATE + INTERVAL 1 MONTH
DO
BEGIN
    DELETE FROM audit_logs
    WHERE created_at < DATE_SUB(CURDATE(), INTERVAL 6 MONTH);
END //

DELIMITER ;

-- =============================================================================
-- INITIAL DATA SEEDING
-- =============================================================================

-- Insert default admin
-- Password: admin123 (hashed with bcrypt, 10 rounds)
INSERT INTO admins (email, password_hash, name, phone) VALUES
('admin@abhyasika.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'System Administrator', '9999999999');

-- Insert sample shifts
INSERT INTO shifts (name, start_time, end_time) VALUES
('Morning Shift', '06:00:00', '12:00:00'),
('Afternoon Shift', '12:00:00', '18:00:00'),
('Evening Shift', '18:00:00', '23:59:59'),
('Full Day', '06:00:00', '23:59:59');

-- Insert sample seats (A1-A10, B1-B10, C1-C10)
INSERT INTO seats (seat_number) VALUES
('A1'), ('A2'), ('A3'), ('A4'), ('A5'), ('A6'), ('A7'), ('A8'), ('A9'), ('A10'),
('B1'), ('B2'), ('B3'), ('B4'), ('B5'), ('B6'), ('B7'), ('B8'), ('B9'), ('B10'),
('C1'), ('C2'), ('C3'), ('C4'), ('C5'), ('C6'), ('C7'), ('C8'), ('C9'), ('C10'),
('D1'), ('D2'), ('D3'), ('D4'), ('D5'), ('D6'), ('D7'), ('D8'), ('D9'), ('D10'),
('E1'), ('E2'), ('E3'), ('E4'), ('E5'), ('E6'), ('E7'), ('E8'), ('E9'), ('E10');

-- Insert a welcome notice
INSERT INTO notices (title, content, target_audience, created_by) VALUES
('Welcome to Abhyasika', 'Welcome to our study room management system. Please ensure you maintain discipline and follow all rules. Happy studying!', 'all', 1);

-- =============================================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- =============================================================================

-- Additional composite indexes for common queries
CREATE INDEX idx_student_payment_lookup ON payments(student_id, payment_year DESC, payment_month DESC);
CREATE INDEX idx_payment_collection ON payments(payment_date, status, amount);
CREATE INDEX idx_active_student_seat ON students(status, is_deleted, seat_id);

-- =============================================================================
-- GRANTS AND PERMISSIONS
-- =============================================================================

-- Create application user (change password in production)
-- CREATE USER 'abhyasika_app'@'localhost' IDENTIFIED BY 'your_secure_password';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON abhyasika_db.* TO 'abhyasika_app'@'localhost';
-- FLUSH PRIVILEGES;

-- =============================================================================
-- DATABASE INFORMATION
-- =============================================================================

-- Show table sizes
SELECT 
    table_name AS 'Table',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.TABLES 
WHERE table_schema = 'abhyasika_db'
ORDER BY (data_length + index_length) DESC;

-- =============================================================================
-- END OF SCHEMA
-- =============================================================================

SELECT 'Database schema created successfully!' as status;
SELECT CONCAT('Total tables: ', COUNT(*)) as info FROM information_schema.TABLES WHERE table_schema = 'abhyasika_db';