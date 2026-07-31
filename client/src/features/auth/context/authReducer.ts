import type { AuthUser, LoginResponse } from "../types/auth.types";

export interface AuthState {
  user: AuthUser | null;
  jwtToken: string | null;
  loading: boolean;
}

export type AuthAction =
  | {
      type: "LOGIN";
      payload: LoginResponse;
    }
  | {
      type: "SET_USER";
      payload: AuthUser;
    }
  | {
      type: "LOGOUT";
    }
  | {
      type: "INITIALIZED";
    };

export const initialAuthState: AuthState = {
  user: null,
  jwtToken: null,
  loading: true,
};

export const authReducer = (
  state: AuthState,
  action: AuthAction,
): AuthState => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        jwtToken: action.payload.accessToken,
      };

    case "SET_USER":
      return {
        ...state,
        user: action.payload,
      };

    case "INITIALIZED":
      return {
        ...state,
        loading: false,
      };

    case "LOGOUT":
      return {
        ...initialAuthState,
        loading: false,
      };

    default:
      return state;
  }
};