import apiClient from "./client";
import { ENDPOINTS } from "./endpoints";

import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
} from "@/features/auth/types/auth.types";

export const authApi = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      ENDPOINTS.AUTH.LOGIN,
      data,
    );

    return response.data;
  },

  async getCurrentUser(): Promise<AuthUser> {
    const response = await apiClient.get<AuthUser>(
      ENDPOINTS.AUTH.ME,
    );

    return response.data;
  },
};