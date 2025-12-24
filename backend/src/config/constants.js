module.exports = {
  USER_ROLES: {
    ADMIN: 'admin',
    STUDENT: 'student'
  },
  
  STUDENT_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    WAITING: 'waiting'
  },
  
  PAYMENT_STATUS: {
    PAID: 'paid',
    PENDING: 'pending',
    OVERDUE: 'overdue'
  },
  
  PAYMENT_MODES: {
    CASH: 'cash',
    UPI: 'upi',
    ONLINE: 'online',
    CARD: 'card'
  },
  
  NOTICE_AUDIENCE: {
    ALL: 'all',
    STUDENTS: 'students',
    ADMINS: 'admins'
  },
  
  AUDIT_ACTIONS: {
    LOGIN: 'login',
    LOGOUT: 'logout',
    CREATE: 'create',
    UPDATE: 'update',
    DELETE: 'delete',
    VIEW: 'view'
  },
  
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500
  }
};