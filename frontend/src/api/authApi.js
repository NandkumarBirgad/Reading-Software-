import axiosInstance from "./axios";
import { storage } from "../utils/storage";

/**
 * ========================
 * Admin login
 * ========================
 */
export const adminLogin = async (credentials) => {
  const response = await axiosInstance.post(
    "/auth/admin/login",
    credentials
  );
  return response.data;
};

/**
 * ========================
 * Student login
 * ========================
 */
export const studentLogin = async (credentials) => {
  const response = await axiosInstance.post(
    "/auth/student/login",
    credentials
  );
  return response.data;
};

/**
 * ========================
 * Change password
 * ========================
 */
export const changePassword = async (passwords) => {
  const response = await axiosInstance.post(
    "/auth/change-password",
    passwords
  );
  return response.data;
};

/**
 * ========================
 * Get current user profile
 * ========================
 */
export const getProfile = async () => {
  const response = await axiosInstance.get("/auth/profile");
  return response.data;
};

/**
 * ========================
 * Logout
 * ========================
 */
export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");

  // clear local storage after logout
  storage.removeToken();
  storage.removeUser();
  storage.removeRole();

  return response.data;
};
