const Joi = require('joi');

/**
 * Create student validation schema
 */
const createStudentSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).required().messages({
    'string.min': 'Password must be at least 8 characters',
    'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
    'any.required': 'Password is required'
  }),
  name: Joi.string().min(2).max(100).required().messages({
    'string.min': 'Name must be at least 2 characters',
    'string.max': 'Name cannot exceed 100 characters',
    'any.required': 'Name is required'
  }),
  phone: Joi.string().pattern(/^[6-9]\d{9}$/).required().messages({
    'string.pattern.base': 'Please provide a valid 10-digit phone number',
    'any.required': 'Phone number is required'
  }),
  address: Joi.string().max(500).optional().allow('', null),
  seat_id: Joi.number().integer().positive().optional().allow(null),
  shift_id: Joi.number().integer().positive().optional().allow(null),
  monthly_fee: Joi.number().positive().precision(2).required().messages({
    'number.positive': 'Monthly fee must be a positive number',
    'any.required': 'Monthly fee is required'
  }),
  joining_date: Joi.date().max('now').required().messages({
    'date.max': 'Joining date cannot be in the future',
    'any.required': 'Joining date is required'
  })
});

/**
 * Update student validation schema
 */
const updateStudentSchema = Joi.object({
  email: Joi.string().email().optional(),
  name: Joi.string().min(2).max(100).optional(),
  phone: Joi.string().pattern(/^[6-9]\d{9}$/).optional(),
  address: Joi.string().max(500).optional().allow('', null),
  seat_id: Joi.number().integer().positive().optional().allow(null),
  shift_id: Joi.number().integer().positive().optional().allow(null),
  monthly_fee: Joi.number().positive().precision(2).optional(),
  status: Joi.string().valid('active', 'inactive', 'waiting').optional()
}).min(1).messages({
  'object.min': 'At least one field is required for update'
});

/**
 * Allocate seat validation schema
 */
const allocateSeatSchema = Joi.object({
  student_id: Joi.number().integer().positive().required().messages({
    'any.required': 'Student ID is required'
  }),
  seat_id: Joi.number().integer().positive().required().messages({
    'any.required': 'Seat ID is required'
  }),
  shift_id: Joi.number().integer().positive().required().messages({
    'any.required': 'Shift ID is required'
  })
});

/**
 * Query filters validation
 */
const studentFiltersSchema = Joi.object({
  status: Joi.string().valid('active', 'inactive', 'waiting').optional(),
  search: Joi.string().max(100).optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});

module.exports = {
  createStudentSchema,
  updateStudentSchema,
  allocateSeatSchema,
  studentFiltersSchema
};