import axiosInstance from './axios';

/**
 * Get admin dashboard
 */
export const getAdminDashboard = async () => {
  const response = await axiosInstance.get('/dashboard/admin');
  return response.data;
};

/**
 * Get student dashboard
 */
export const getStudentDashboard = async () => {
  const response = await axiosInstance.get('/dashboard/student');
  return response.data;
};