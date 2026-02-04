import React, { createContext, useContext, useState } from "react";

/* ✅ Create Context */
const AuthContext = createContext();

/* ✅ Auth Provider */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  /* ✅ Login Function */
  const login = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
    setUser(userData);
  };

  /* ✅ Logout Function */
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ✅ Correct useAuth Hook */
export function useAuth() {
  return useContext(AuthContext);
}
