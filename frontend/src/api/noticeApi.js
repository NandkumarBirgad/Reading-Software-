import axiosInstance from './axios';

/**
 * Get all notices
 */
export const getAllNotices = async (params = {}) => {
  const response = await axiosInstance.get('/notices', { params });
  return response.data;
};

/**
 * Get notice by ID
 */
export const getNoticeById = async (id) => {
  const response = await axiosInstance.get(`/notices/${id}`);
  return response.data;
};

/**
 * Create notice
 */
export const createNotice = async (noticeData) => {
  const response = await axiosInstance.post('/notices', noticeData);
  return response.data;
};

/**
 * Update notice
 */
export const updateNotice = async (id, noticeData) => {
  const response = await axiosInstance.put(`/notices/${id}`, noticeData);
  return response.data;
};

/**
 * Delete notice
 */
export const deleteNotice = async (id) => {
  const response = await axiosInstance.delete(`/notices/${id}`);
  return response.data;
};