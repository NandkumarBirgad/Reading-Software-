const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');
const { authenticate } = require('../middleware/auth');
const { adminOnly, selfOrAdmin } = require('../middleware/rbac');
const { validate, validateQuery } = require('../middleware/validation');
const {
  createStudentSchema,
  updateStudentSchema,
  allocateSeatSchema,
  studentFiltersSchema
} = require('../validators/student.validator');

/**
 * @route   POST /api/v1/students
 * @desc    Create new student
 * @access  Private (Admin only)
 */
router.post('/', authenticate, adminOnly, validate(createStudentSchema), studentController.createStudent);

/**
 * @route   GET /api/v1/students
 * @desc    Get all students with filters and pagination
 * @access  Private (Admin only)
 */
router.get('/', authenticate, adminOnly, validateQuery(studentFiltersSchema), studentController.getAllStudents);

/**
 * @route   GET /api/v1/students/statistics
 * @desc    Get student statistics
 * @access  Private (Admin only)
 */
router.get('/statistics', authenticate, adminOnly, studentController.getStatistics);

/**
 * @route   GET /api/v1/students/waiting-list
 * @desc    Get waiting list
 * @access  Private (Admin only)
 */
router.get('/waiting-list', authenticate, adminOnly, studentController.getWaitingList);

/**
 * @route   POST /api/v1/students/allocate-seat
 * @desc    Allocate seat to student
 * @access  Private (Admin only)
 */
router.post('/allocate-seat', authenticate, adminOnly, validate(allocateSeatSchema), studentController.allocateSeat);

/**
 * @route   GET /api/v1/students/:id
 * @desc    Get student by ID
 * @access  Private (Admin or Self)
 */
router.get('/:id', authenticate, selfOrAdmin, studentController.getStudentById);

/**
 * @route   PUT /api/v1/students/:id
 * @desc    Update student
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, adminOnly, validate(updateStudentSchema), studentController.updateStudent);

/**
 * @route   DELETE /api/v1/students/:id
 * @desc    Delete student (soft delete)
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, adminOnly, studentController.deleteStudent);

module.exports = router;