import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, name, roles: [] }
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("auth");
    if (raw) {
      const { user, token } = JSON.parse(raw);
      setUser(user);
      setToken(token);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const { username, password } = credentials;
    // call your API -> get token + user
    // here: simulate
    const fakeUser = { id: 1, name: "Sakthi", roles: "admin" };
    const fakeToken = "jwt.token.here";
    setUser(fakeUser);
    setToken(fakeToken);
    localStorage.setItem(
      "auth",
      JSON.stringify({ user: fakeUser, token: fakeToken })
    );
    return { user: fakeUser };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
     
     {
      loading ? <div>Loading...</div> : children
     }
    </AuthContext.Provider>
  );
}
