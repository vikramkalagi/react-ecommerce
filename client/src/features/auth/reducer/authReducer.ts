import type { LoginResponse } from "../types/auth.types";

export interface AuthState {
    user: LoginResponse["user"] | null;
    jwtToken: string | null;
}