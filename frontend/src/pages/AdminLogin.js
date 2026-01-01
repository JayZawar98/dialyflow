import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function AdminLogin() {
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
            // For now, using same login endpoint but we might want a specific one later
            // Or just check role on frontend if we use a unified login
            const res = await api.post("/auth/login-centre", { email, password });

            const { token, role, user } = res.data;

            if (role !== "SUPER_ADMIN" && email !== "super@dialyflow.com") {
                setError("Unauthorized. This portal is for Super Admins only.");
                return;
            }

            // Clear previous sessions to avoid Navbar conflicts
            localStorage.clear();

            localStorage.setItem("token", token);
            localStorage.setItem("role", "SUPER_ADMIN");
            localStorage.setItem("adminName", user?.name || "Super Admin");

            navigate("/admin-dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed.");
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
                    <div className="bg-teal-600 p-4 rounded-xl text-2xl shadow-lg shadow-teal-500/20">🛡️</div>
                </div>

                <h2 className="text-2xl font-bold text-center text-gray-900">Super Admin Access</h2>
                <p className="text-center text-gray-500 mt-1">Platform-Wide Governance</p>

                {error && <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-100">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <label className="block mt-6 text-sm font-medium text-gray-700">Admin Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="super@dialyflow.com"
                        className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <label className="block mt-4 text-sm font-medium text-gray-700">Password</label>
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
                        className="w-full mt-8 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 shadow-md shadow-teal-500/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                        {loading ? "Authenticating..." : "🛡️ Enter Control Center"}
                    </button>
                </form>
            </div>
        </div>
    );
}
