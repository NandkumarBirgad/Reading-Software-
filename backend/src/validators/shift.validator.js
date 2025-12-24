const Joi = require('joi');

/**
 * Create shift validation schema
 */
const createShiftSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Shift name must be at least 2 characters',
    'string.max': 'Shift name cannot exceed 50 characters',
    'any.required': 'Shift name is required'
  }),
  start_time: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/).required().messages({
    'string.pattern.base': 'Start time must be in HH:MM:SS format',
    'any.required': 'Start time is required'
  }),
  end_time: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/).required().messages({
    'string.pattern.base': 'End time must be in HH:MM:SS format',
    'any.required': 'End time is required'
  })
});

/**
 * Update shift validation schema
 */
const updateShiftSchema = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  start_time: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/).optional(),
  end_time: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/).optional(),
  is_active: Joi.boolean().optional()
}).min(1).messages({
  'object.min': 'At least one field is required for update'
});

module.exports = {
  createShiftSchema,
  updateShiftSchema
};