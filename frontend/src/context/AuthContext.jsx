import { createContext, useContext, useState, useEffect, useCallback } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [userProfile, setUserProfile] = useState(null);

  const refreshUserProfile = useCallback(async () => {
    const t = localStorage.getItem("token");
    if (!t) {
      setUserProfile(null);
      return;
    }
    try {
      const res = await API.get("/user/account");
      setUserProfile(res.data.profile ?? null);
    } catch {
      setUserProfile(null);
    }
  }, []);

  useEffect(() => {
    if (token) {
      refreshUserProfile();
    } else {
      setUserProfile(null);
    }
  }, [token, refreshUserProfile]);

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUserProfile(null);
  };

  return (
    <AuthContext.Provider value={{ token, userProfile, refreshUserProfile, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);