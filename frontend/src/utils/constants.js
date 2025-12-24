// ============================
// App / Environment
// ============================
export const APP_NAME =
  import.meta.env.VITE_APP_NAME || "Abhyasika Management System";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

// ============================
// User Roles (🔥 ALWAYS LOWERCASE)
// ============================
export const USER_ROLES = {
  ADMIN: "admin",
  STUDENT: "student",
};

// ============================
// Student Status
// ============================
export const STUDENT_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  WAITING: "waiting",
};

// ============================
// Payment Status
// ============================
export const PAYMENT_STATUS = {
  PAID: "paid",
  PENDING: "pending",
  OVERDUE: "overdue",
};

// ============================
// Payment Modes
// ============================
export const PAYMENT_MODES = {
  CASH: "cash",
  UPI: "upi",
  ONLINE: "online",
  CARD: "card",
};

// ============================
// Notice Audience
// ============================
export const NOTICE_AUDIENCE = {
  ALL: "all",
  STUDENTS: "students",
  ADMINS: "admins",
};

// ============================
// Status Colors (UI Helpers)
// ============================
export const STATUS_COLORS = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
  waiting: "bg-yellow-100 text-yellow-800",

  paid: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  overdue: "bg-red-100 text-red-800",
};

// ============================
// Months
// ============================
export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
