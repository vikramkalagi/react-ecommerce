import { Routes, Route } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../features/auth/pages/LoginPage";


const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
         <Route path="/" element={<LoginPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;