import { useState } from "react";

import  authService  from "../services/auth.service";

import type {
  LoginRequest} from "../types/auth.types";

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (data: LoginRequest) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authService.login(data);

            return response;
        } catch (err) {
            setError("Login failed.");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        login,
        loading,
        error,
    };
};