import axios from 'axios'
import { BASE_URL } from "@/config/env";
import { useAuthStore } from "@/store/auth/store";

const http = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
http.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(config);
    return config;
  },
  (error) => Promise.reject(error)
);

// 👉 response interceptor
http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.log(error, );

    return Promise.reject(error);
  }
);
export default http;
