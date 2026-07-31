import apiClient from "./client";
import { ENDPOINTS } from "./endpoints";

import type { DashboardResponse } from "@/features/dashboard/types/dashboard.types";

export const dashboardApi = {
  async getDashboard(): Promise<DashboardResponse> {
    const response = await apiClient.get<DashboardResponse>(
      ENDPOINTS.DASHBOARD.BASE,
    );

    return response.data;
  },
};