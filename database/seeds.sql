-- =============================================================================
-- ABHYASIKA MANAGEMENT SYSTEM - SAMPLE DATA
-- Purpose: Populate database with sample data for testing
-- WARNING: Only use in development/testing environments
-- =============================================================================

USE abhyasika_db;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Clear existing data (except admins table to keep default admin)
TRUNCATE TABLE audit_logs;
TRUNCATE TABLE payments;
TRUNCATE TABLE notices;
DELETE FROM students WHERE id > 0;
ALTER TABLE students AUTO_INCREMENT = 1;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- SAMPLE STUDENTS
-- Password for all: student123 (hashed with bcrypt)
-- =============================================================================

INSERT INTO students (email, password_hash, name, phone, address, seat_id, shift_id, monthly_fee, joining_date, status) VALUES
('john.doe@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'John Doe', '9876543210', '123 Main Street, City', 1, 1, 2000.00, '2024-01-15', 'active'),
('jane.smith@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Jane Smith', '9876543211', '456 Park Avenue, City', 2, 1, 2000.00, '2024-01-20', 'active'),
('mike.johnson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Mike Johnson', '9876543212', '789 Oak Road, City', 3, 2, 1800.00, '2024-02-01', 'active'),
('sarah.williams@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Sarah Williams', '9876543213', '321 Elm Street, City', 4, 2, 1800.00, '2024-02-10', 'active'),
('david.brown@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'David Brown', '9876543214', '654 Maple Drive, City', 5, 3, 2200.00, '2024-03-01', 'active'),
('emily.davis@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Emily Davis', '9876543215', '987 Pine Lane, City', 6, 3, 2200.00, '2024-03-15', 'active'),
('robert.miller@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Robert Miller', '9876543216', '147 Cedar Court, City', 7, 1, 2000.00, '2024-04-01', 'active'),
('lisa.wilson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Lisa Wilson', '9876543217', '258 Birch Street, City', 8, 2, 1800.00, '2024-04-20', 'active'),
('james.moore@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'James Moore', '9876543218', '369 Walnut Road, City', 9, 3, 2200.00, '2024-05-01', 'active'),
('mary.taylor@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Mary Taylor', '9876543219', '741 Spruce Avenue, City', 10, 1, 2000.00, '2024-05-15', 'active'),
('william.anderson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'William Anderson', '9876543220', '852 Ash Boulevard, City', NULL, NULL, 1800.00, '2024-11-01', 'waiting'),
('jennifer.thomas@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Jennifer Thomas', '9876543221', '963 Cypress Lane, City', NULL, NULL, 2000.00, '2024-11-10', 'waiting'),
('christopher.jackson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Christopher Jackson', '9876543222', '159 Willow Court, City', NULL, NULL, 1800.00, '2024-11-20', 'waiting');

-- =============================================================================
-- SAMPLE PAYMENTS
-- =============================================================================

-- Payments for 2024
-- January payments
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(1, 2000.00, '2024-01-15', 1, 2024, 'cash', 'paid', 1),
(2, 2000.00, '2024-01-20', 1, 2024, 'upi', 'paid', 1);

-- February payments
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(1, 2000.00, '2024-02-05', 2, 2024, 'cash', 'paid', 1),
(2, 2000.00, '2024-02-05', 2, 2024, 'online', 'paid', 1),
(3, 1800.00, '2024-02-08', 2, 2024, 'upi', 'paid', 1);

-- March payments
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(1, 2000.00, '2024-03-03', 3, 2024, 'cash', 'paid', 1),
(2, 2000.00, '2024-03-04', 3, 2024, 'upi', 'paid', 1),
(3, 1800.00, '2024-03-05', 3, 2024, 'online', 'paid', 1),
(4, 1800.00, '2024-03-12', 3, 2024, 'cash', 'paid', 1),
(5, 2200.00, '2024-03-15', 3, 2024, 'upi', 'paid', 1);

-- April payments
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(1, 2000.00, '2024-04-02', 4, 2024, 'cash', 'paid', 1),
(2, 2000.00, '2024-04-03', 4, 2024, 'upi', 'paid', 1),
(3, 1800.00, '2024-04-04', 4, 2024, 'online', 'paid', 1),
(4, 1800.00, '2024-04-05', 4, 2024, 'cash', 'paid', 1),
(5, 2200.00, '2024-04-06', 4, 2024, 'upi', 'paid', 1),
(6, 2200.00, '2024-04-15', 4, 2024, 'online', 'paid', 1),
(7, 2000.00, '2024-04-18', 4, 2024, 'cash', 'paid', 1);

-- May to November payments (all students paid on time)
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) 
SELECT 
    s.id,
    s.monthly_fee,
    DATE_ADD(CONCAT(2024, '-', LPAD(m.month, 2, '0'), '-01'), INTERVAL FLOOR(RAND() * 7) DAY),
    m.month,
    2024,
    CASE FLOOR(RAND() * 4)
        WHEN 0 THEN 'cash'
        WHEN 1 THEN 'upi'
        WHEN 2 THEN 'online'
        ELSE 'card'
    END,
    'paid',
    1
FROM students s
CROSS JOIN (
    SELECT 5 as month UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 
    UNION SELECT 9 UNION SELECT 10 UNION SELECT 11
) m
WHERE s.status = 'active' AND s.id <= 10
    AND (s.id <= 2 OR m.month >= MONTH(s.joining_date));

-- December payments - some pending
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(1, 2000.00, '2024-12-05', 12, 2024, 'cash', 'paid', 1),
(2, 2000.00, '2024-12-06', 12, 2024, 'upi', 'paid', 1),
(3, 1800.00, '2024-12-07', 12, 2024, 'online', 'paid', 1),
(4, 1800.00, '2024-12-08', 12, 2024, 'cash', 'paid', 1),
(5, 2200.00, '2024-12-09', 12, 2024, 'upi', 'paid', 1);

-- Some pending payments for December
INSERT INTO payments (student_id, amount, payment_date, payment_month, payment_year, payment_mode, status, created_by) VALUES
(6, 2200.00, '2024-12-01', 12, 2024, 'cash', 'pending', 1),
(7, 2000.00, '2024-12-01', 12, 2024, 'upi', 'pending', 1),
(8, 1800.00, '2024-12-01', 12, 2024, 'online', 'overdue', 1);

-- =============================================================================
-- SAMPLE NOTICES
-- =============================================================================

INSERT INTO notices (title, content, target_audience, is_active, created_by) VALUES
('Welcome to Abhyasika', 'Welcome to our study room management system. Please ensure you maintain discipline and follow all rules. Happy studying!', 'all', TRUE, 1),
('Holiday Notice', 'The study room will be closed on 25th December 2024 for Christmas. Please plan accordingly.', 'all', TRUE, 1),
('New Timings', 'Starting from next month, evening shift timings will be extended till 11:00 PM.', 'students', TRUE, 1),
('Payment Reminder', 'Dear students, please ensure your December fees are paid by the 10th of the month to avoid late fees.', 'students', TRUE, 1),
('Maintenance Update', 'AC maintenance is scheduled for this weekend. The study room will remain open.', 'all', TRUE, 1),
('Exam Special Hours', 'During exam season (Jan-Feb), we will have special extended hours. Details to follow.', 'students', FALSE, 1);

-- =============================================================================
-- SAMPLE AUDIT LOGS
-- =============================================================================

INSERT INTO audit_logs (user_id, user_type, action, entity_type, entity_id, details, ip_address) VALUES
(1, 'admin', 'login', NULL, NULL, '{"timestamp": "2024-12-20 09:00:00"}', '192.168.1.1'),
(1, 'admin', 'create', 'student', 1, '{"student_name": "John Doe"}', '192.168.1.1'),
(1, 'admin', 'create', 'payment', 1, '{"student_id": 1, "amount": 2000}', '192.168.1.1'),
(1, 'student', 'login', NULL, NULL, '{"timestamp": "2024-12-20 10:00:00"}', '192.168.1.2'),
(1, 'admin', 'create', 'notice', 1, '{"title": "Welcome to Abhyasika"}', '192.168.1.1');

-- =============================================================================
-- VERIFICATION QUERIES
-- =============================================================================

-- Count records
SELECT 'Students' as Table_Name, COUNT(*) as Count FROM students
UNION ALL
SELECT 'Seats', COUNT(*) FROM seats
UNION ALL
SELECT 'Shifts', COUNT(*) FROM shifts
UNION ALL
SELECT 'Payments', COUNT(*) FROM payments
UNION ALL
SELECT 'Notices', COUNT(*) FROM notices
UNION ALL
SELECT 'Admins', COUNT(*) FROM admins
UNION ALL
SELECT 'Audit Logs', COUNT(*) FROM audit_logs;

-- Show payment summary
SELECT 
    CONCAT(payment_month, '/', payment_year) as Month,
    COUNT(*) as Total_Payments,
    SUM(amount) as Total_Amount,
    SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as Paid_Count,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as Pending_Count
FROM payments
GROUP BY payment_year, payment_month
ORDER BY payment_year DESC, payment_month DESC
LIMIT 5;

-- Show seat occupancy
SELECT 
    is_occupied,
    COUNT(*) as count
FROM seats
WHERE is_active = TRUE
GROUP BY is_occupied;

SELECT '✓ Sample data loaded successfully!' as Status;