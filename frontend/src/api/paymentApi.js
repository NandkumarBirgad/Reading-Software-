import axiosInstance from './axios';

/**
 * Get all payments
 */
export const getAllPayments = async (params = {}) => {
  const response = await axiosInstance.get('/payments', { params });
  return response.data;
};

/**
 * Get payment by ID
 */
export const getPaymentById = async (id) => {
  const response = await axiosInstance.get(`/payments/${id}`);
  return response.data;
};

/**
 * Create payment
 */
export const createPayment = async (paymentData) => {
  const response = await axiosInstance.post('/payments', paymentData);
  return response.data;
};

/**
 * Update payment
 */
export const updatePayment = async (id, paymentData) => {
  const response = await axiosInstance.put(`/payments/${id}`, paymentData);
  return response.data;
};

/**
 * Delete payment
 */
export const deletePayment = async (id) => {
  const response = await axiosInstance.delete(`/payments/${id}`);
  return response.data;
};

/**
 * Get student payment history
 */
export const getStudentPaymentHistory = async (studentId) => {
  const response = await axiosInstance.get(`/payments/student/${studentId}`);
  return response.data;
};

/**
 * Get due list
 */
export const getDueList = async (params = {}) => {
  const response = await axiosInstance.get('/payments/due-list', { params });
  return response.data;
};

/**
 * Get overdue payments
 */
export const getOverduePayments = async () => {
  const response = await axiosInstance.get('/payments/overdue');
  return response.data;
};

/**
 * Get monthly collection
 */
export const getMonthlyCollection = async (params = {}) => {
  const response = await axiosInstance.get('/payments/monthly-collection', { params });
  return response.data;
};