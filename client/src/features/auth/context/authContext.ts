import { createContext } from "react";
import type { LoginResponse } from "../types/auth.types";

export interface AuthContextType {
  user: LoginResponse["user"] | null;
  jwtToken: string | null;
  isAuthenticated: boolean;

  login: (data: LoginResponse) => void;
  logout: () => void;
}

export const AuthContext =
  createContext<AuthContextType | null>(null);