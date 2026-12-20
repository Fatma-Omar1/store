import { createContext, useEffect, useState } from "react";
import { loginUser, getMe } from "../api/auth.api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get current user
  const fetchUser = async () => {
    const response = await getMe();

    const userData = response.data.user || response.data;

    setUser(userData);

    localStorage.setItem("user", JSON.stringify(userData));

    return userData;
  };

  // Check authentication when app starts
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        await fetchUser();
      } catch (error) {
        console.error("Authentication failed:", error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login
  const login = async (email, password) => {
    try {
      const response = await loginUser({
        email,
        password,
      });

      const token =
        response.data.token || response.data.accessToken;

      if (!token) {
        return {
          success: false,
          message: "No authentication token received",
        };
      }

      localStorage.setItem("token", token);

      await fetchUser();

      return { success: true };

    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setUser(null);

      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Login failed. Please try again.",
      };
    }
  };

  // Logout
  const logout = () => {
    setUser(null);

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}