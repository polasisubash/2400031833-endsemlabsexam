import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";


function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  // Apply stored theme immediately on login
  useEffect(() => {
    if (user) {
      document.body.className = user.theme || "light";
    } else {
      document.body.className = "light";
    }
  }, [user]);

  const handleLogin = (userData) => setUser(userData);

  const handleRegister = (username) => {
    setShowRegister(false);
    const users = JSON.parse(localStorage.getItem("users"));
    setUser(users[username]);
  };

  return (
    <div>
      {!user ? (
        <div style={{ textAlign: "center" }}>
          {showRegister ? (
            <Register onRegister={handleRegister} />
          ) : (
            <Login onLogin={handleLogin} />
          )}
          <button
            className="toggle-btn"
            onClick={() => setShowRegister(!showRegister)}
          >
            {showRegister ? "Go to Login" : "Go to Register"}
          </button>
        </div>
      ) : (
        <ThemeToggle currentUser={user} setUser={setUser} />
      )}
    </div>
  );
}

export default App;