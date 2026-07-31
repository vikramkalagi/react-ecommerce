import type { AxiosInstance } from "axios";

import { getAuth } from "@/features/auth/utils/authStorage";

const setupInterceptors = (apiClient: AxiosInstance) => {
  apiClient.interceptors.request.use(
    (config) => {
      const auth = getAuth();

      if (auth?.accessToken) {
        config.headers.Authorization = `Bearer ${auth.accessToken}`;
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        console.warn("Unauthorized request");
      }

      return Promise.reject(error);
    },
  );
};

export default setupInterceptors;