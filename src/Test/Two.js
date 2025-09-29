import React, { useState, createContext, useContext } from "react";

// 1. Create Auth Context
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  const login = () => {
    setUser({ isLoggedIn: true, name: "Alice" });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, name: "" });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 2. Navbar Component
const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      {user.isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </nav>
  );
};

// 3. Dashboard Component
const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ margin: "20px" }}>
      {user.isLoggedIn ? (
        <h2>Welcome, {user.name} 🎉</h2>
      ) : (
        <h2>Please log in</h2>
      )}
    </div>
  );
};

// 4. App Component
const Two = () => {
  return (
    <AuthProvider>
      <Navbar />
      <Dashboard />
    </AuthProvider>
  );
};

export default Two;
