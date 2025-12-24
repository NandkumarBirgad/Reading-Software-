import axiosInstance from './axios';

/**
 * Get all shifts
 */
export const getAllShifts = async (params = {}) => {
  const response = await axiosInstance.get('/shifts', { params });
  return response.data;
};

/**
 * Create shift
 */
export const createShift = async (shiftData) => {
  const response = await axiosInstance.post('/shifts', shiftData);
  return response.data;
};

/**
 * Update shift
 */
export const updateShift = async (id, shiftData) => {
  const response = await axiosInstance.put(`/shifts/${id}`, shiftData);
  return response.data;
};

/**
 * Delete shift
 */
export const deleteShift = async (id) => {
  const response = await axiosInstance.delete(`/shifts/${id}`);
  return response.data;
};