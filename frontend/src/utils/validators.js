/**
 * Validate email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (10 digits)
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate strong password
 * At least 8 characters, 1 uppercase, 1 lowercase, 1 number
 */
export const isStrongPassword = (password) => {
  if (!password || password.length < 8) return false;
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  return hasUpperCase && hasLowerCase && hasNumber;
};

/**
 * Generic field validator
 */
export const validateField = (fieldName, value, rules = {}) => {
  // Required check
  if (rules.required && (!value || value.toString().trim() === '')) {
    return `${fieldName} is required`;
  }

  // If not required and empty, skip other validations
  if (!value || value.toString().trim() === '') {
    return null;
  }

  // Email validation
  if (rules.email && !isValidEmail(value)) {
    return `${fieldName} must be a valid email address`;
  }

  // Phone validation
  if (rules.phone && !isValidPhone(value)) {
    return `${fieldName} must be a valid 10-digit phone number`;
  }

  // Min length
  if (rules.minLength && value.length < rules.minLength) {
    return `${fieldName} must be at least ${rules.minLength} characters`;
  }

  // Max length
  if (rules.maxLength && value.length > rules.maxLength) {
    return `${fieldName} must not exceed ${rules.maxLength} characters`;
  }

  // Min value (for numbers)
  if (rules.min !== undefined && parseFloat(value) < rules.min) {
    return `${fieldName} must be at least ${rules.min}`;
  }

  // Max value (for numbers)
  if (rules.max !== undefined && parseFloat(value) > rules.max) {
    return `${fieldName} must not exceed ${rules.max}`;
  }

  // Custom pattern
  if (rules.pattern && !rules.pattern.test(value)) {
    return rules.patternMessage || `${fieldName} format is invalid`;
  }

  return null;
};