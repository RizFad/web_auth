"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sun, Moon } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [loadingLogout, setLoadingLogout] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // 🔥 NEW
  const router = useRouter();

  useEffect(() => {
    fetchUser();

    // 🔥 load theme dari localStorage
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setDarkMode(false);
      document.body.classList.add("light");
    }
  }, []);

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

  const fetchUser = async () => {
    const res = await fetch("http://localhost:3000/api/auth/me", {
      credentials: "include",
    });

    if (!res.ok) {
      router.push("/login");
      return;
    }

    const data = await res.json();
    setUser(data.user);
  };

  const handleLogout = async () => {
    setLoadingLogout(true);

    try {
      await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      router.push("/login");
    } catch {
      setLoadingLogout(false);
    }
  };

  if (!user) return <p className="loading">Loading...</p>;

  return (
    <>
      {/* 🔥 TOGGLE THEME */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* 🔥 LOADING LOGOUT */}
      {loadingLogout && (
        <div className="loading-overlay">
          <div className="loading-box">
            <Loader2 className="loading-spin" size={40} />
            <p>Logging out...</p>
          </div>
        </div>
      )}

      <div className="dashboard-wrapper">
        
        <div className="dashboard-card">
          
          <div className="dashboard-header">
            <h1>Dashboard</h1>
            <p>{user.email}</p>
          </div>

          <div className="dashboard-content">
            <p>Welcome back 👋</p>
          </div>

          <button
            onClick={handleLogout}
            className="logout-btn"
            disabled={loadingLogout}
          >
            Logout
          </button>

        </div>
      </div>
    </>
  );
}