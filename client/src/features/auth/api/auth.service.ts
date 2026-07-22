import apiClient from "@/api/client";
import { API_ENDPOINTS } from "@/api/endpoints";

import type {
  LoginRequest,
  LoginResponse,
} from "@/features/auth/types/auth.types";

class AuthService {
  // /**
  //  * Login User
  //  */
  // async login(
  //   credentials: LoginRequest
  // ): Promise<LoginResponse> {
  //   const response = await apiClient.post<LoginResponse>(
  //     API_ENDPOINTS.AUTH.LOGIN,
  //     credentials
  //   );

  //   return response.data;
  // }

  async login(
  credentials: LoginRequest
): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    jwtToken: "fake-jwt-token-123456",
    user: {
      id: 1,
      name: "Vikram",
      email: credentials.email,
    },
  };
}

  /**
   * Logout User
   */
  async logout(): Promise<void> {
    await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  }

  /**
   * Get Logged In User Profile
   */
  async getProfile() {
    const response = await apiClient.get(
      API_ENDPOINTS.AUTH.PROFILE
    );

    return response.data;
  }
}

const authService = new AuthService();

export default authService;