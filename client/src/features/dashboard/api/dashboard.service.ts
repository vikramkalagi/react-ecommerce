import apiClient from "@/api/client";

import type { DashboardSummary } from "../types/dashboard.types";
import { DASHBOARD_ENDPOINTS } from "../constants/dashboard-endpoints";

export const dashboardService = {
  async getSummary(): Promise<DashboardSummary> {
    const { data } = await apiClient.get(
      DASHBOARD_ENDPOINTS.SUMMARY
    );

    return data;
  },
};