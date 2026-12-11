
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const API = "http://localhost:5000/api/auth";

async function request(path, method = "GET", body) {
  const response = await fetch(`${API}${path}`, {
    method,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request("/me")
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password, role) {
    const data = await request("/login", "POST", {
      email,
      password,
      role,
    });

    setUser(data.user);
    return data.user;
  }

  async function register(details) {
    const data = await request(
      "/register",
      "POST",
      details
    );

    setUser(data.user);
    return data.user;
  }

  async function logout() {
    await request("/logout", "POST");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
