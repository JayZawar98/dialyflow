import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuthStore } from "../store/authStore";

export default function DashboardLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login State
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  // Register State
  const [regData, setRegData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    serologyStatus: "NEGATIVE",
    dialysisFrequency: 3
  });

  const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });
  const handleRegChange = (e) => setRegData({ ...regData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", loginData);
      const { token, user } = res.data;
      setAuth(token, user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Convert frequency to number
      const payload = {
        ...regData,
        dialysisFrequency: Number(regData.dialysisFrequency)
      };

      const res = await api.post("/auth/register", payload);
      // On success, we can auto-login or ask them to login. Let's ask to login for simplicity.
      setIsLogin(true);
      alert("Registration Successful! Please Login.");
    } catch (err) {
      console.error(err);
      let errorMsg = err.response?.data?.error || "Registration failed. Check your inputs.";

      // Attempt to extract more specific details if available
      if (err.response?.data?.details) {
        const details = err.response.data.details;
        // Zod error structure normally contains an "issues" array
        if (details.issues && Array.isArray(details.issues)) {
          const issuesStr = details.issues.map(i => `${i.path.join('.')}: ${i.message}`).join(' | ');
          errorMsg = `Validation Error: ${issuesStr}`;
        } else if (typeof details === 'string') {
          errorMsg += ` (${details})`;
        } else {
          errorMsg += " (Check console for details)";
        }
      }

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="auth-container card">
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {isLogin ? "Patient Login" : "New Patient Registration"}
        </h2>

        {error && (
          <div style={{
            backgroundColor: "#fee2e2",
            color: "#b91c1c",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "15px",
            fontSize: "0.9rem"
          }}>
            {error}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="label">Email Address</label>
              <input
                name="email"
                type="email"
                className="input"
                value={loginData.email}
                onChange={handleLoginChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Password</label>
              <input
                name="password"
                type="password"
                className="input"
                value={loginData.password}
                onChange={handleLoginChange}
                required
              />
            </div>
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? <span className="spinner"></span> : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="label">Full Name</label>
              <input
                name="fullName"
                type="text"
                className="input"
                value={regData.fullName}
                onChange={handleRegChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Mobile Number</label>
              <input
                name="mobile"
                type="tel"
                className="input"
                value={regData.mobile}
                onChange={handleRegChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Email Address</label>
              <input
                name="email"
                type="email"
                className="input"
                value={regData.email}
                onChange={handleRegChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Password (Min 6 chars)</label>
              <input
                name="password"
                type="password"
                className="input"
                value={regData.password}
                onChange={handleRegChange}
                required
                minLength={6}
              />
            </div>

            <div className="flex gap-4">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="label">Serology Status</label>
                <select
                  name="serologyStatus"
                  className="select"
                  value={regData.serologyStatus}
                  onChange={handleRegChange}
                >
                  <option value="NEGATIVE">Normal (Negative)</option>
                  <option value="HCV_POS">HCV Positive</option>
                  <option value="HBV_POS">HBV Positive</option>
                  <option value="HIV_POS">HIV Positive</option>
                </select>
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="label">Dialysis Freq/Week</label>
                <input
                  name="dialysisFrequency"
                  type="number"
                  className="input"
                  min="1" max="7"
                  value={regData.dialysisFrequency}
                  onChange={handleRegChange}
                />
              </div>
            </div>

            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? <span className="spinner"></span> : "Register"}
            </button>
          </form>
        )}

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <button
            className="btn btn-outline"
            style={{ fontSize: "0.85rem", border: "none" }}
            onClick={() => { setIsLogin(!isLogin); setError(""); }}
          >
            {isLogin ? "Don't have an account? Register for free" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
