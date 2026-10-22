"use client";

import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "inventory_user";

const DEMO_USERS = {
  admin: {
    id: "demo-admin",
    name: "Demo Warehouse",
    email: "admin@stockpilot.demo",
    role: "admin",
    location: "Mumbai North",
    isDemo: true,
  },
  client: {
    id: "demo-client",
    name: "Demo Kirana Store",
    email: "shop@stockpilot.demo",
    role: "client",
    location: "Mumbai",
    isDemo: true,
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(STORAGE_KEY);
    if (!savedUser) return null;
    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  });
  const loading = false;

  const login = (userData, token = null) => {
    const nextUser = { ...userData, ...(token ? { token } : {}) };
    setUser(nextUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    if (token) localStorage.setItem("authToken", token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
  };

  const loginDemo = (role) => {
    const demoUser = DEMO_USERS[role] || DEMO_USERS.client;
    localStorage.setItem("userRole", demoUser.role);
    login(demoUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginDemo, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
