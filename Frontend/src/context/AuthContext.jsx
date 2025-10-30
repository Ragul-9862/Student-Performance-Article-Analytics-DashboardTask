import React, { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import API from "../api/apiService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    if (token && token !== "null" && token !== "undefined") {
      try {
    
        const cleanToken = token.startsWith("Bearer ")
          ? token.split(" ")[1]
          : token;

        const decoded = jwtDecode(cleanToken);

   
        if (decoded.exp * 1000 < Date.now()) {
          console.warn("⏰ Token expired. Logging out...");
          logout();
        } else {
          setUser({
            id: decoded.id,
            role: decoded.role,
            name: decoded.name || null,
            email: decoded.email || null,
          });
        }
      } catch (err) {
        console.error("❌ Invalid token:", err);
        logout();
      }
    }
    setLoading(false);
  }, [token]);

  
  const login = async (email, password) => {
    try {
      const res = await API.post("/auth/login", { email, password });
      const { token: newToken } = res.data;

      if (!newToken) throw new Error("Token missing in response");

      localStorage.setItem("token", newToken);
      setToken(newToken);

      const cleanToken = newToken.startsWith("Bearer ")
        ? newToken.split(" ")[1]
        : newToken;

      const decoded = jwtDecode(cleanToken);

      setUser({
        id: decoded.id,
        role: decoded.role,
        name: decoded.name || null,
        email: decoded.email || null,
      });

      return decoded;
    } catch (err) {
      console.error("Login error:", err);
      throw err.response?.data?.message || "Login failed";
    }
  };

 
  const register = async (name, email, password, role) => {
    try {
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
        role,
      });
      return res.data;
    } catch (err) {
      console.error("Register error:", err);
      throw err.response?.data?.message || "Registration failed";
    }
  };

 
  const logout = () => {
    console.log("👋 Logging out...");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);
