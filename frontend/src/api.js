import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  // If path starts with /admin, use admin_token; else student_token
  const isAdminRoute = config.url?.startsWith("/admin");
  const tokenKey     = isAdminRoute ? "admin_token" : "student_token";
  const token        = sessionStorage.getItem(tokenKey) || localStorage.getItem(tokenKey);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
