import axios from "axios";
import { API_BASE_URL } from "../utils/constants";
import { storage } from "../utils/storage";
import toast from "react-hot-toast";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = storage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = storage.getToken();

    // 🔥 MOCK LOGIN → IGNORE ALL AUTH ERRORS
    if (token === "mock-token-123") {
      return Promise.reject(error);
    }

    if (error.response) {
      const { status, data } = error.response;

      if (status === 401) {
        storage.removeToken();
        storage.removeUser();
        storage.removeRole();
        window.location.href = "/login";
        toast.error("Session expired. Please login again.");
      } else if (status === 429) {
        toast.error("Too many login attempts, please try again later.");
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } else {
      toast.error("Network error");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
