import { useMemo, useReducer, useEffect, type PropsWithChildren } from "react";
import { saveAuth, getAuth, clearAuth } from "../utils/authStorage";
import { AuthContext } from "./authContext";
import type { LoginResponse } from "../types/auth.types";
import { authReducer, initialAuthState } from "./authReducer";
import { authApi } from "@/api";

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    const initialize = async () => {
      const auth = getAuth();

      if (!auth) {
        dispatch({
          type: "INITIALIZED",
        });
        return;
      }

      try {
        dispatch({
          type: "LOGIN",
          payload: auth,
        });

        const user = await authApi.getCurrentUser();

        dispatch({
          type: "SET_USER",
          payload: user,
        });
      } catch (error) {
        console.error(error);

        clearAuth();

        dispatch({
          type: "LOGOUT",
        });
      } finally {
        dispatch({
          type: "INITIALIZED",
        });
      }
    };

    initialize();
  }, []);

  const login = async (data: LoginResponse) => {
    saveAuth(data);

    dispatch({
      type: "LOGIN",
      payload: data,
    });

    try {
      const user = await authApi.getCurrentUser();

      dispatch({
        type: "SET_USER",
        payload: user,
      });
    } catch (error) {
      console.error(error);

      logout();
    }
  };

  const logout = () => {
    clearAuth();
    dispatch({
      type: "LOGOUT",
    });
  };

  const value = useMemo(
    () => ({
      user: state.user,
      jwtToken: state.jwtToken,
      loading: state.loading,
      isAuthenticated: !!state.jwtToken,
      login,
      logout,
    }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
