import { useMemo, useReducer, useEffect, type PropsWithChildren } from "react";
import { saveAuth, getAuth, clearAuth } from "../utils/authStorage";
import { AuthContext } from "./authContext";
import type { LoginResponse } from "../types/auth.types";
import { authReducer, initialAuthState } from "./authReducer";

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    const auth = getAuth();

    if (auth) {
      dispatch({
        type: "LOGIN",
        payload: auth,
      });
    }
  }, []);
  const login = (data: LoginResponse) => {
    console.log("AuthProvider Login Called", data);
    saveAuth(data);

    dispatch({
      type: "LOGIN",
      payload: data,
    });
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
      isAuthenticated: !!state.jwtToken,
      login,
      logout,
    }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
