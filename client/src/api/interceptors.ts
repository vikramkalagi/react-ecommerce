import type { AxiosInstance } from "axios";

const setupInterceptors = (apiClient: AxiosInstance) => {
  apiClient.interceptors.request.use(
    (config) => {
      console.log("Request:", config.method?.toUpperCase(), config.url);
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  apiClient.interceptors.response.use(
    (response) => {
      console.log("Response:", response.status, response.config.url);
      return response;
    },
    (error) => {
      console.error("API Error:", error);
      return Promise.reject(error);
    }
  );
};

export default setupInterceptors;