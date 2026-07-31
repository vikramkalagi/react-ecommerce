import { createContext } from "react";

import type { AuthUser, LoginResponse } from "../types/auth.types";
//This will create shared container
export interface AuthContextType {
  user: AuthUser | null;
  jwtToken: string | null;
  loading: boolean;
  isAuthenticated: boolean;

  login: (data: LoginResponse) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
