import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function CentreLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login-centre", { email, password });

      const { token, user } = res.data; // token is at top level
      const { centreId, centreName, name: adminName } = user; // others are in user object

      // Clear previous sessions to avoid Navbar conflicts
      localStorage.clear();

      localStorage.setItem("token", token);
      localStorage.setItem("centreId", centreId);
      localStorage.setItem("centreName", centreName);
      localStorage.setItem("adminName", adminName);

      navigate("/centre-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20">
      <Link to="/" className="mb-6 text-gray-600 hover:text-gray-900 flex items-center gap-2">
        ← Back to Home
      </Link>

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
        <div className="flex justify-center mb-4">
          <div className="bg-teal-600 p-4 rounded-xl text-2xl">🏥</div>
        </div>

        <h2 className="text-2xl font-bold text-center">Centre Partner Login</h2>
        <p className="text-center text-gray-500 mt-1">Manage your dialysis facility</p>

        {error && <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="block mt-6 text-sm font-medium">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="centre@example.com"
            className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          <label className="block mt-4 text-sm font-medium">Password *</label>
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
            className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            {loading ? "Logging in..." : "Login to Centre Dashboard"}
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          New Centre?{" "}
          <Link
            to="/register-centre"
            className="text-teal-600 font-medium hover:underline"
          >
            Register First
          </Link>
        </p>
      </div>
    </div>
  );
}
