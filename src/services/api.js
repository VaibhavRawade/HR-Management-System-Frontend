import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8086/api",
});

// ✅ REQUEST INTERCEPTOR (already done)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔥 RESPONSE INTERCEPTOR (ADD THIS) IF Token Time Expires
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      
      console.log("Token expired or invalid");

      // ❌ remove old token
      localStorage.removeItem("token");

      // ❌ optional: remove user data
      localStorage.removeItem("roleName");

      // 🔁 redirect to login
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;