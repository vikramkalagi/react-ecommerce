import type { LoginResponse } from "../types/auth.types";

export const AUTH_STORAGE_KEY = "auth";

export const saveAuth = (data: LoginResponse) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
};

export const getAuth = (): LoginResponse | null => {
  try {
    const auth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!auth) return null;
    return JSON.parse(auth);
  } catch {
    clearAuth();
    return null;
  }
};

export const clearAuth = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};