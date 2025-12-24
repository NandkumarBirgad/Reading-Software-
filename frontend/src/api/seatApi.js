import axiosInstance from './axios';

/**
 * Get all seats
 */
export const getAllSeats = async (params = {}) => {
  const response = await axiosInstance.get('/seats', { params });
  return response.data;
};

/**
 * Create seat
 */
export const createSeat = async (seatData) => {
  const response = await axiosInstance.post('/seats', seatData);
  return response.data;
};

/**
 * Update seat
 */
export const updateSeat = async (id, seatData) => {
  const response = await axiosInstance.put(`/seats/${id}`, seatData);
  return response.data;
};

/**
 * Get occupancy stats
 */
export const getOccupancyStats = async () => {
  const response = await axiosInstance.get('/seats/occupancy-stats');
  return response.data;
};