import axios from 'axios';
import { BASE_URL } from '@/config/env';
import { useAuthStore } from '@/store/auth/store';
import { logHttpRequest, logHttpResponse, logHttpError } from '@/config/reactotron';

const http = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    logHttpRequest(config);
    return config;
  },
  (error) => Promise.reject(error),
);

http.interceptors.response.use(
  (response) => {
    logHttpResponse(response);
    return response.data;
  },
  (error) => {
    logHttpError(error);
    return Promise.reject(error);
  },
);

export default http;
