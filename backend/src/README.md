# Abhyasika Management System - Backend API

Production-grade REST API for managing study room operations including student management, seat allocation, payment tracking, and administrative functions.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with role-based access control (Admin/Student)
- **Student Management**: Complete CRUD operations with seat allocation
- **Payment Tracking**: Monthly fee management with due date tracking
- **Seat Management**: Real-time seat availability tracking
- **Shift Management**: Configurable time slots
- **Notice Board**: Announcements for students and admins
- **Audit Logging**: Track all important system actions
- **Dashboard**: Real-time statistics for admins and students

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston
- **Password Hashing**: bcryptjs

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

## ⚙️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Set up database**
```bash
# Import the schema
mysql -u root -p < ../database/schema.sql
```

5. **Start the server**
```bash
# Development
npm run dev

# Production
npm start
```

## 🌐 API Endpoints

### Authentication
- `POST /api/v1/auth/admin/login` - Admin login
- `POST /api/v1/auth/student/login` - Student login
- `POST /api/v1/auth/change-password` - Change password
- `GET /api/v1/auth/profile` - Get user profile
- `POST /api/v1/auth/logout` - Logout

### Students
- `POST /api/v1/students` - Create student
- `GET /api/v1/students` - Get all students
- `GET /api/v1/students/:id` - Get student by ID
- `PUT /api/v1/students/:id` - Update student
- `DELETE /api/v1/students/:id` - Delete student
- `GET /api/v1/students/waiting-list` - Get waiting list
- `POST /api/v1/students/allocate-seat` - Allocate seat

### Payments
- `POST /api/v1/payments` - Create payment
- `GET /api/v1/payments` - Get all payments
- `GET /api/v1/payments/:id` - Get payment by ID
- `PUT /api/v1/payments/:id` - Update payment
- `DELETE /api/v1/payments/:id` - Delete payment
- `GET /api/v1/payments/due-list` - Get due list
- `GET /api/v1/payments/overdue` - Get overdue payments
- `GET /api/v1/payments/monthly-collection` - Get monthly collection

### Seats
- `POST /api/v1/seats` - Create seat
- `GET /api/v1/seats` - Get all seats
- `GET /api/v1/seats/:id` - Get seat by ID
- `PUT /api/v1/seats/:id` - Update seat
- `GET /api/v1/seats/occupancy-stats` - Get occupancy statistics

### Shifts
- `POST /api/v1/shifts` - Create shift
- `GET /api/v1/shifts` - Get all shifts
- `GET /api/v1/shifts/:id` - Get shift by ID
- `PUT /api/v1/shifts/:id` - Update shift
- `DELETE /api/v1/shifts/:id` - Delete shift

### Notices
- `POST /api/v1/notices` - Create notice
- `GET /api/v1/notices` - Get all notices
- `GET /api/v1/notices/:id` - Get notice by ID
- `PUT /api/v1/notices/:id` - Update notice
- `DELETE /api/v1/notices/:id` - Delete notice

### Dashboard
- `GET /api/v1/dashboard/admin` - Admin dashboard
- `GET /api/v1/dashboard/student` - Student dashboard

### Admin
- `GET /api/v1/admin/list` - Get all admins
- `GET /api/v1/admin/audit-logs` - Get audit logs

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS protection
- Helmet security headers
- SQL injection prevention
- Input validation with Joi
- Audit logging for sensitive operations

## 📝 Environment Variables
```env
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=abhyasika_db

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

# Security
BCRYPT_ROUNDS=10
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
ALLOWED_ORIGINS=http://localhost:5173
```

## 🧪 Testing
```bash
npm test
```

## 📦 Project Structure
```
backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Express middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation schemas
│   └── app.js           # Express app setup
├── logs/                # Application logs
├── .env                 # Environment variables
├── .env.example         # Environment variables template
├── server.js            # Entry point
└── package.json         # Dependencies
```

## 🚀 Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secret
- [ ] Configure proper CORS origins
- [ ] Set up SSL/TLS
- [ ] Configure database connection pooling
- [ ] Set up log rotation
- [ ] Enable rate limiting
- [ ] Configure backup strategy
- [ ] Set up monitoring

## 📄 License

MIT

## 👥 Author

Your Name

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines first.