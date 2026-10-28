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
    if (__DEV__) {
      const Reactotron = require('reactotron-react-native').default
      Reactotron.display({
        name: 'HTTP Request',
        preview: `${config.method?.toUpperCase()} ${config.url}`,
        value: { url: config.url, method: config.method, data: config.data, params: config.params },
      })
    }
    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      const Reactotron = require('reactotron-react-native').default
      Reactotron.display({
        name: 'HTTP Response',
        preview: `${response.status} ${response.config.url}`,
        value: response.data,
      })
    }
    return response.data
  },
  (error) => {
    if (__DEV__) {
      const Reactotron = require('reactotron-react-native').default
      Reactotron.display({
        name: 'HTTP Error',
        preview: `${error.response?.status} ${error.config?.url}`,
        value: error.response?.data,
        important: true,
      })
    }
    return Promise.reject(error);
  }
);

export default http;