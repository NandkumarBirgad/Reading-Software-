const Joi = require('joi');

/**
 * Create payment validation schema
 */
const createPaymentSchema = Joi.object({
  student_id: Joi.number().integer().positive().required().messages({
    'any.required': 'Student ID is required'
  }),
  amount: Joi.number().positive().precision(2).required().messages({
    'number.positive': 'Amount must be a positive number',
    'any.required': 'Amount is required'
  }),
  payment_date: Joi.date().max('now').required().messages({
    'date.max': 'Payment date cannot be in the future',
    'any.required': 'Payment date is required'
  }),
  payment_month: Joi.number().integer().min(1).max(12).required().messages({
    'number.min': 'Month must be between 1 and 12',
    'number.max': 'Month must be between 1 and 12',
    'any.required': 'Payment month is required'
  }),
  payment_year: Joi.number().integer().min(2020).max(2100).required().messages({
    'number.min': 'Invalid year',
    'number.max': 'Invalid year',
    'any.required': 'Payment year is required'
  }),
  payment_mode: Joi.string().valid('cash', 'upi', 'online', 'card').required().messages({
    'any.only': 'Payment mode must be one of: cash, upi, online, card',
    'any.required': 'Payment mode is required'
  }),
  status: Joi.string().valid('paid', 'pending', 'overdue').default('paid'),
  remarks: Joi.string().max(500).optional().allow('', null)
});

/**
 * Update payment validation schema
 */
const updatePaymentSchema = Joi.object({
  amount: Joi.number().positive().precision(2).optional(),
  payment_date: Joi.date().max('now').optional(),
  payment_mode: Joi.string().valid('cash', 'upi', 'online', 'card').optional(),
  status: Joi.string().valid('paid', 'pending', 'overdue').optional(),
  remarks: Joi.string().max(500).optional().allow('', null)
}).min(1).messages({
  'object.min': 'At least one field is required for update'
});

/**
 * Payment filters validation
 */
const paymentFiltersSchema = Joi.object({
  student_id: Joi.number().integer().positive().optional(),
  status: Joi.string().valid('paid', 'pending', 'overdue').optional(),
  payment_month: Joi.number().integer().min(1).max(12).optional(),
  payment_year: Joi.number().integer().min(2020).max(2100).optional(),
  from_date: Joi.date().optional(),
  to_date: Joi.date().optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});

/**
 * Due list query validation
 */
const dueListSchema = Joi.object({
  month: Joi.number().integer().min(1).max(12).optional(),
  year: Joi.number().integer().min(2020).max(2100).optional()
});

module.exports = {
  createPaymentSchema,
  updatePaymentSchema,
  paymentFiltersSchema,
  dueListSchema
};