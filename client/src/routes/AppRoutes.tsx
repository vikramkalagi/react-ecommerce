import { Navigate, Route, Routes } from "react-router-dom";

import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import DashboardPage from "@/features/auth/pages/DashboardPage";
import PublicRoute from "./PublicRoute";
import MainLayout from "@/layout/MainLayout";
import OrdersPage from "@/features/auth/pages/OrdersPage";
import ProductsPage from "@/features/auth/pages/ProductsPage";
import CustomersPage from "@/features/auth/pages/CustomersPage";
import SettingsPage from "@/features/auth/pages/SettingsPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public Routes */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};


export default AppRoutes;