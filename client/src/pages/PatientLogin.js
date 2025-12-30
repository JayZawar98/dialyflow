import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import api from "../api/api";

export default function PatientLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (location.state?.alertMessage) {
      setError(location.state.alertMessage);
      // Clear state so it doesn't persist on refresh/back
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;

      localStorage.clear(); // Clear any previous admin/centre sessions

      localStorage.setItem("token", token);
      localStorage.setItem("patientName", user.name);
      localStorage.setItem("patientId", user.id);
      localStorage.setItem("userRole", "PATIENT");

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Check email/password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20">

      <Link to="/" className="mb-6 text-gray-600 hover:text-gray-900">
        ← Back to Home
      </Link>

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center">Patient Login</h2>
        <p className="text-center text-gray-500 mt-1">
          Access your dialysis bookings
        </p>

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <label className="block mt-6 text-sm font-medium">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          {/* Password */}
          <label className="block mt-4 text-sm font-medium">
            Password *
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          New User?{" "}
          <Link
            to="/patient-signup"
            className="text-teal-600 font-medium hover:underline"
          >
            Register First
          </Link>
        </p>
      </div>
    </div>
  );
}
