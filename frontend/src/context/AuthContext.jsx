import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { fetchCurrentUser, loginUser, registerUser, googleLogin, logoutUser } from "../services/authService";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistSession = (token, userData, rememberMe) => {
    const store = rememberMe ? localStorage : sessionStorage;
    store.setItem("token", token);
    store.setItem("user", JSON.stringify(userData));
  };

  const clearSession = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
  };

  // Auto-login on app load if a token exists
  const loadUser = useCallback(async () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { user: me } = await fetchCurrentUser();
      setUser(me);
    } catch (err) {
      clearSession();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email, password, rememberMe) => {
    const data = await loginUser({ email, password, rememberMe });
    persistSession(data.token, data.user, rememberMe);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await registerUser(payload);
    persistSession(data.token, data.user, false);
    setUser(data.user);
    return data;
  };

  const loginWithGoogle = async (credential) => {
    const data = await googleLogin(credential);
    persistSession(data.token, data.user, true);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      // ignore network errors on logout
    }
    clearSession();
    setUser(null);
  };

  const updateLocalUser = (updatedFields) => {
    setUser((prev) => {
      const next = { ...prev, ...updatedFields };
      const store = localStorage.getItem("user") ? localStorage : sessionStorage;
      store.setItem("user", JSON.stringify(next));
      return next;
    });
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    loginWithGoogle,
    logout,
    updateLocalUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
