import axiosInstance from './axios';

/**
 * Get all students
 */
export const getAllStudents = async (params = {}) => {
  const response = await axiosInstance.get('/students', { params });
  return response.data;
};

/**
 * Get student by ID
 */
export const getStudentById = async (id) => {
  const response = await axiosInstance.get(`/students/${id}`);
  return response.data;
};

/**
 * Create student
 */
export const createStudent = async (studentData) => {
  const response = await axiosInstance.post('/students', studentData);
  return response.data;
};

/**
 * Update student
 */
export const updateStudent = async (id, studentData) => {
  const response = await axiosInstance.put(`/students/${id}`, studentData);
  return response.data;
};

/**
 * Delete student
 */
export const deleteStudent = async (id) => {
  const response = await axiosInstance.delete(`/students/${id}`);
  return response.data;
};

/**
 * Get waiting list
 */
export const getWaitingList = async () => {
  const response = await axiosInstance.get('/students/waiting-list');
  return response.data;
};

/**
 * Allocate seat
 */
export const allocateSeat = async (allocationData) => {
  const response = await axiosInstance.post('/students/allocate-seat', allocationData);
  return response.data;
};

/**
 * Get student statistics
 */
export const getStudentStatistics = async () => {
  const response = await axiosInstance.get('/students/statistics');
  return response.data;
};