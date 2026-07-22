import type { LoginResponse } from "../types/auth.types";

export interface AuthState {
  user: LoginResponse["user"] | null;
  jwtToken: string | null;
}

export type AuthAction =
  | {
      type: "LOGIN";
      payload: LoginResponse;
    }
  | {
      type: "LOGOUT";
    };

export const initialAuthState: AuthState = {
  user: null,
  jwtToken: null,
};

export const authReducer = (
  state: AuthState,
  action: AuthAction
): AuthState => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        jwtToken: action.payload.jwtToken,
      };
    case "LOGOUT":
      return initialAuthState;

    default:
      return state;
  }
};