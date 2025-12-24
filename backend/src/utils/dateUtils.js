/**
 * Get current date in YYYY-MM-DD format
 */
function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get current month and year
 */
function getCurrentMonthYear() {
  const now = new Date();
  return {
    month: now.getMonth() + 1, // 1-12
    year: now.getFullYear()
  };
}

/**
 * Check if payment is overdue
 */
function isPaymentOverdue(paymentMonth, paymentYear) {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
  
  if (paymentYear < currentYear) return true;
  if (paymentYear === currentYear && paymentMonth < currentMonth) return true;
  
  return false;
}

/**
 * Format date to readable string
 */
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Get month name from number
 */
function getMonthName(monthNumber) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[monthNumber - 1] || '';
}

module.exports = {
  getCurrentDate,
  getCurrentMonthYear,
  isPaymentOverdue,
  formatDate,
  getMonthName
};