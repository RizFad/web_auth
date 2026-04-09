"use client";

import { useState, useEffect } from "react";
import { Eye, EyeOff, Loader2, Sun, Moon } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // 🔥 NEW

  // 🔥 load theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setDarkMode(false);
      document.body.classList.add("light");
    }
  }, []);

  // 🔥 toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.body.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  const handleLogin = async (e: any) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        setLoading(false);
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Terjadi kesalahan");
      setLoading(false);
    }
  };

  return (
    <>
      {/* 🔥 TOGGLE BUTTON */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* 🔥 LOADING */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-box">
            <Loader2 className="loading-spin" size={40} />
            <p>Logging in...</p>
          </div>
        </div>
      )}

      <div className="login-wrapper">
        <div className="login-card">
          
          <h2 className="login-title">Log in</h2>

          {error && (
            <p style={{ color: "red", fontSize: "13px", marginBottom: "10px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleLogin}>
            
            <input
              type="email"
              placeholder="johndoe@gmail.com"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="login-input password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />

              <span
                className="eye-icon"
                onClick={() => !loading && setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              Log in
            </button>
          </form>
        </div>
      </div>
    </>
  );
}