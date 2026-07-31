import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

import { authApi } from "@/api";
import useAuth from "../context/useAuth";
import type { LoginRequest } from "../types/auth.types";

export function useLogin() {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { login } = useAuth();

  const handleLogin = async (values: LoginRequest) => {
    try {
      setLoading(true);

      const response = await authApi.login(values);

      await login(response);

      enqueueSnackbar("Login successful", {
        variant: "success",
      });

      navigate("/");
    } catch (error) {
      console.error(error);

      enqueueSnackbar("Invalid email or password", {
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleLogin,
  };
}