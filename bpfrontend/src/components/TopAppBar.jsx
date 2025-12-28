import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function TopAppBar() {
  const navigate = useNavigate();
  const { token, clearAuth } = useAuthStore();
  const isAuthenticated = Boolean(token);

  const handleLogoClick = () => {
    if (isAuthenticated) navigate("/dashboard");
    else navigate("/dashboardLogin");
  };

  const handleLogout = () => {
    clearAuth();
    localStorage.removeItem("token");
    navigate("/dashboardLogin");
  };

  return (
    <header className="header">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <button onClick={handleLogoClick} style={{background:'none',border:'none',cursor:'pointer'}}>
          <strong>BP</strong>
        </button>
      </div>
      <nav>
        <Link to="/about" style={{marginRight:12}}>About</Link>
        <Link to="/contact" style={{marginRight:12}}>Contact</Link>
        {isAuthenticated ? (
          <button onClick={handleLogout} className="button">Logout</button>
        ) : (
          <button className="button" onClick={() => navigate('/dashboardLogin')}>Register/Login</button>
        )}
      </nav>
    </header>
  );
}
