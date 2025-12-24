const Joi = require('joi');

/**
 * Create seat validation schema
 */
const createSeatSchema = Joi.object({
  seat_number: Joi.string().min(1).max(10).required().messages({
    'string.min': 'Seat number is required',
    'string.max': 'Seat number cannot exceed 10 characters',
    'any.required': 'Seat number is required'
  })
});

/**
 * Update seat validation schema
 */
const updateSeatSchema = Joi.object({
  seat_number: Joi.string().min(1).max(10).optional(),
  is_active: Joi.boolean().optional()
}).min(1).messages({
  'object.min': 'At least one field is required for update'
});

module.exports = {
  createSeatSchema,
  updateSeatSchema
};