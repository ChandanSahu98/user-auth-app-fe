import { createContext, useContext, useState, useEffect } from "react";
import API from "./api/api";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Check auth on refresh
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await API.get("/protected");
        setUser(data.user); // 👈 IMPORTANT
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ✅ Login
  const login = async (email, password) => {
    try {
      const { data } = await API.post("/auth/login", { email, password });

      if (data) {
        setUser(data.token); // 1️⃣ set user
        navigate("/dashboard", { replace: true }); // 2️⃣ then navigate
      }
    } catch (err) {
      console.error("Login error", err);
      throw err;
    }
  };

  // logout
  const logout = async () => {
    await API.post("/auth/logout");
    setUser(null);
    navigate("/login", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
