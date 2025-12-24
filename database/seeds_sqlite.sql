-- Abhyasika Database Seeds (SQLite Version)
-- Sample data for development

-- Insert default admin
INSERT OR IGNORE INTO admins (email, password, name, role) VALUES
('admin@abhyasika.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'System Admin', 'admin');

-- Insert sample seats
INSERT OR IGNORE INTO seats (seat_number, room, is_occupied) VALUES
('A-001', 'Room A', 0),
('A-002', 'Room A', 0),
('A-003', 'Room A', 0),
('A-004', 'Room A', 0),
('A-005', 'Room A', 0),
('B-001', 'Room B', 0),
('B-002', 'Room B', 0),
('B-003', 'Room B', 0),
('B-004', 'Room B', 0),
('B-005', 'Room B', 0),
('C-001', 'Room C', 0),
('C-002', 'Room C', 0),
('C-003', 'Room C', 0),
('C-004', 'Room C', 0),
('C-005', 'Room C', 0);

-- Insert sample shifts
INSERT OR IGNORE INTO shifts (name, start_time, end_time, description, is_active) VALUES
('Morning Shift', '06:00:00', '12:00:00', 'Early morning study session', 1),
('Afternoon Shift', '12:00:00', '18:00:00', 'Afternoon study session', 1),
('Evening Shift', '18:00:00', '22:00:00', 'Evening study session', 1);

-- Insert sample students
INSERT OR IGNORE INTO students (student_id, email, password, name, phone, address, seat_id, shift_id, status, enrollment_date) VALUES
('STU001', 'john.doe@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'John Doe', '9876543210', '123 Main Street, City', 1, 1, 'active', '2024-01-15'),
('STU002', 'jane.smith@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Jane Smith', '9876543211', '456 Park Avenue, City', 2, 1, 'active', '2024-01-20'),
('STU003', 'mike.johnson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Mike Johnson', '9876543212', '789 Oak Road, City', 3, 2, 'active', '2024-02-01'),
('STU004', 'sarah.williams@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Sarah Williams', '9876543213', '321 Elm Street, City', 4, 2, 'active', '2024-02-10'),
('STU005', 'david.brown@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'David Brown', '9876543214', '654 Maple Drive, City', 5, 3, 'active', '2024-03-01'),
('STU006', 'emily.davis@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Emily Davis', '9876543215', '987 Pine Lane, City', 6, 3, 'active', '2024-03-15'),
('STU007', 'robert.miller@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Robert Miller', '9876543216', '147 Cedar Court, City', 7, 1, 'active', '2024-04-01'),
('STU008', 'lisa.wilson@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Lisa Wilson', '9876543217', '258 Birch Street, City', 8, 2, 'active', '2024-04-20'),
('STU009', 'james.moore@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'James Moore', '9876543218', '369 Walnut Road, City', 9, 3, 'active', '2024-05-01'),
('STU010', 'mary.taylor@email.com', '$2b$10$X.P5FZxBLMKqA1UR7QxUzO5nLwZ2LXqvE.TL2E4vF7NQ.t1zR0yYm', 'Mary Taylor', '9876543219', '741 Spruce Avenue, City', 10, 1, 'active', '2024-05-15');

-- Update seat occupancy based on assigned students
UPDATE seats SET is_occupied = 1 WHERE id IN (SELECT seat_id FROM students WHERE seat_id IS NOT NULL);

-- Insert sample payments
INSERT OR IGNORE INTO payments (student_id, amount, payment_date, payment_method, month, year, notes) VALUES
(1, 2000.00, '2024-01-15', 'cash', 1, 2024, 'January fee'),
(1, 2000.00, '2024-02-05', 'cash', 2, 2024, 'February fee'),
(1, 2000.00, '2024-03-03', 'cash', 3, 2024, 'March fee'),
(1, 2000.00, '2024-12-05', 'cash', 12, 2024, 'December fee'),
(2, 2000.00, '2024-01-20', 'online', 1, 2024, 'January fee'),
(2, 2000.00, '2024-02-05', 'online', 2, 2024, 'February fee'),
(2, 2000.00, '2024-03-04', 'online', 3, 2024, 'March fee'),
(2, 2000.00, '2024-12-06', 'online', 12, 2024, 'December fee'),
(3, 1800.00, '2024-02-08', 'upi', 2, 2024, 'February fee'),
(3, 1800.00, '2024-03-05', 'upi', 3, 2024, 'March fee'),
(3, 1800.00, '2024-12-07', 'upi', 12, 2024, 'December fee'),
(4, 1800.00, '2024-03-12', 'cash', 3, 2024, 'March fee'),
(5, 2200.00, '2024-03-15', 'upi', 3, 2024, 'March fee'),
(6, 2200.00, '2024-12-01', 'cash', 12, 2024, 'December fee - pending'),
(7, 2000.00, '2024-12-01', 'upi', 12, 2024, 'December fee - pending'),
(8, 1800.00, '2024-12-01', 'online', 12, 2024, 'December fee - overdue');

-- Insert sample notices
INSERT OR IGNORE INTO notices (title, content, priority, is_active, created_by) VALUES
('Welcome to Abhyasika', 'Welcome to our study room management system. Please ensure you maintain discipline and follow all rules. Happy studying!', 'medium', 1, 1),
('Holiday Notice', 'The study room will be closed on 25th December 2024 for Christmas. Please plan accordingly.', 'high', 1, 1),
('New Timings', 'Starting from next month, evening shift timings will be extended till 11:00 PM.', 'medium', 1, 1),
('Payment Reminder', 'Dear students, please ensure your December fees are paid by the 10th of the month to avoid late fees.', 'high', 1, 1),
('Maintenance Update', 'AC maintenance is scheduled for this weekend. The study room will remain open.', 'low', 1, 1),
('Exam Special Hours', 'During exam season (Jan-Feb), we will have special extended hours. Details to follow.', 'medium', 0, 1);

-- Insert sample audit logs
INSERT OR IGNORE INTO audit_logs (user_id, user_type, action, table_name, record_id, old_values, new_values, ip_address) VALUES
(1, 'admin', 'login', NULL, NULL, NULL, '{"timestamp": "2024-12-20 09:00:00"}', '192.168.1.1'),
(1, 'admin', 'create', 'student', 1, NULL, '{"student_name": "John Doe"}', '192.168.1.1'),
(1, 'admin', 'create', 'payment', 1, NULL, '{"student_id": 1, "amount": 2000}', '192.168.1.1'),
(1, 'student', 'login', NULL, NULL, NULL, '{"timestamp": "2024-12-20 10:00:00"}', '192.168.1.2'),
(1, 'admin', 'create', 'notice', 1, NULL, '{"title": "Welcome to Abhyasika"}', '192.168.1.1');
