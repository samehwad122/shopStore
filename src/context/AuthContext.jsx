import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      try {
        setUsers(JSON.parse(storedUsers));
      } catch {
        localStorage.removeItem("users");
      }
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const register = (data) => {
    const exists = users.find((u) => u.email === data.email);
    if (exists) {
      return { success: false, error: "An account with this email already exists" };
    }
    const newUsers = [...users, data];
    setUsers(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
    return { success: true };
  };

  const login = (data) => {
    setLoading(true);
    const emailMatch = users.find((u) => u.email === data.email);
    if (!emailMatch) {
      setLoading(false);
      return { success: false, error: "No account found with this email" };
    }
    if (emailMatch.password !== data.password) {
      setLoading(false);
      return { success: false, error: "Incorrect password. Please try again." };
    }
    setUser(emailMatch);
    localStorage.setItem("user", JSON.stringify(emailMatch));
    setLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
