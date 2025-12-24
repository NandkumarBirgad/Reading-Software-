const Joi = require('joi');

/**
 * Create notice validation schema
 */
const createNoticeSchema = Joi.object({
  title: Joi.string().min(3).max(255).required().messages({
    'string.min': 'Title must be at least 3 characters',
    'string.max': 'Title cannot exceed 255 characters',
    'any.required': 'Title is required'
  }),
  content: Joi.string().min(10).required().messages({
    'string.min': 'Content must be at least 10 characters',
    'any.required': 'Content is required'
  }),
  target_audience: Joi.string().valid('all', 'students', 'admins').default('all')
});

/**
 * Update notice validation schema
 */
const updateNoticeSchema = Joi.object({
  title: Joi.string().min(3).max(255).optional(),
  content: Joi.string().min(10).optional(),
  target_audience: Joi.string().valid('all', 'students', 'admins').optional(),
  is_active: Joi.boolean().optional()
}).min(1).messages({
  'object.min': 'At least one field is required for update'
});

/**
 * Notice filters validation
 */
const noticeFiltersSchema = Joi.object({
  target_audience: Joi.string().valid('all', 'students', 'admins').optional(),
  is_active: Joi.boolean().optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});

module.exports = {
  createNoticeSchema,
  updateNoticeSchema,
  noticeFiltersSchema
};