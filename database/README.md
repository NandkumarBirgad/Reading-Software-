# Abhyasika Database Documentation

## Overview

This directory contains all database-related files for the Abhyasika Management System.

## Files

- **schema.sql**: Complete database schema with tables, views, procedures, triggers
- **seeds.sql**: Sample data for development/testing
- **backup.sql**: Backup and restore instructions
- **migrations/**: Database migration scripts

## Database Setup

### 1. Create Database
```bash
mysql -u root -p < schema.sql
```

### 2. Load Sample Data (Development Only)
```bash
mysql -u root -p < seeds.sql
```

## Database Structure

### Tables

1. **admins**: Administrator accounts
2. **students**: Student information and seat allocations
3. **seats**: Study room seats
4. **shifts**: Time slot definitions
5. **payments**: Payment transactions
6. **notices**: Announcements and notices
7. **audit_logs**: System activity logs

### Views

- `v_active_students`: Active students with complete information
- `v_payment_summary`: Monthly payment statistics
- `v_seat_statistics`: Seat occupancy data
- `v_current_month_payment_status`: Current month payment status

### Stored Procedures

- `sp_get_overdue_students`: Get students with overdue payments
- `sp_monthly_revenue_report`: Generate monthly revenue report
- `sp_allocate_seat`: Allocate seat to student
- `sp_free_seat`: Free seat allocation
- `sp_generate_due_list`: Generate monthly due list

### Triggers

- `trg_update_seat_occupancy_*`: Automatically update seat occupancy
- `trg_prevent_last_admin_delete`: Prevent deleting last admin
- `trg_validate_payment_date`: Validate payment dates

### Functions

- `fn_student_total_paid`: Calculate total amount paid by student
- `fn_available_seats_count`: Get available seats count
- `fn_has_paid_for_month`: Check if student paid for specific month

## Default Credentials

**Admin Account:**
- Email: admin@abhyasika.com
- Password: admin123

⚠️ **IMPORTANT**: Change this password immediately in production!

## Backup Strategy

### Manual Backup
```bash
mysqldump -u root -p abhyasika_db > backup_$(date +%Y%m%d).sql
```

### Automated Daily Backup

Add to crontab:
```bash
0 2 * * * mysqldump -u root -pPASSWORD abhyasika_db | gzip > /backups/abhyasika_$(date +\%Y\%m\%d).sql.gz
```

### Restore from Backup
```bash
mysql -u root -p abhyasika_db < backup_YYYYMMDD.sql
```

## Performance Optimization

### Indexes

All frequently queried columns have appropriate indexes:
- Primary keys (automatic)
- Foreign keys
- Email addresses (for login)
- Status fields
- Date fields for payment queries
- Composite indexes for multi-column queries

### Query Optimization Tips

1. Use the provided views for common queries
2. Avoid `SELECT *` in application code
3. Use prepared statements to prevent SQL injection
4. Regularly run `ANALYZE TABLE` on large tables
5. Monitor slow query log

## Security

### User Permissions

Create application-specific database user:
```sql
CREATE USER 'abhyasika_app'@'localhost' IDENTIFIED BY 'secure_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON abhyasika_db.* TO 'abhyasika_app'@'localhost';
FLUSH PRIVILEGES;
```

### Security Best Practices

1. Never use root user in application
2. Use strong passwords
3. Limit user permissions to necessary operations only
4. Enable SSL for database connections in production
5. Regularly update MySQL version
6. Monitor audit logs for suspicious activity

## Maintenance

### Regular Tasks

1. **Daily**: Automated backups
2. **Weekly**: Check table sizes and optimize if needed
3. **Monthly**: Clean old audit logs (automated via event)
4. **Quarterly**: Review and optimize slow queries

### Optimization Commands
```sql
-- Analyze tables
ANALYZE TABLE students, payments, seats;

-- Optimize tables
OPTIMIZE TABLE students, payments, seats;

-- Check table status
SHOW TABLE STATUS FROM abhyasika_db;
```

## Troubleshooting

### Common Issues

**Issue**: Cannot connect to database
**Solution**: Check MySQL service is running and credentials are correct

**Issue**: Slow queries
**Solution**: Run EXPLAIN on slow queries, add appropriate indexes

**Issue**: Deadlocks
**Solution**: Review transaction isolation levels and query order

**Issue**: Disk space full
**Solution**: Clean old backup files, optimize tables, archive old data

## Migration Guide

When making schema changes:

1. Create new migration file in `migrations/` directory
2. Name format: `XXX_description.sql` (e.g., `002_add_student_photo.sql`)
3. Include both UP and DOWN migrations
4. Test on development database first
5. Document changes in migration file
6. Apply to production during maintenance window

## Data Dictionary

See individual table definitions in `schema.sql` for detailed column descriptions and constraints.

## Support

For database-related questions, contact the database administrator or refer to MySQL documentation.