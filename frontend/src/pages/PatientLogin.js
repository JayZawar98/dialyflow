import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import api from "../api/api";
/* ✅ NEW: Imports for feedback */
import { CheckCircle, XCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function PatientLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* ✅ NEW: Validation States */
  const [isEmailValid, setIsEmailValid] = useState(null); // null, true, false
  const [isPasswordValid, setIsPasswordValid] = useState(null);

  useEffect(() => {
    if (location.state?.alertMessage) {
      toast.error(location.state.alertMessage);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Real-time Email Validation
  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsEmailValid(emailRegex.test(val));
    if (val === "") setIsEmailValid(null);
  };

  // Real-time Password Validation
  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setIsPasswordValid(val.length >= 6); 
    if (val === "") setIsPasswordValid(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;

      localStorage.clear();
      localStorage.setItem("token", token);
      localStorage.setItem("patientName", user.name);
      localStorage.setItem("patientId", user.id);
      localStorage.setItem("userRole", "PATIENT");

      toast.success(`Welcome back, ${user.name}!`);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.error || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20 transition-all">

      <Link to="/" className="mb-6 text-gray-600 hover:text-gray-900">
        ← Back to Home
      </Link>

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 animate-in fade-in zoom-in duration-300">
        <h2 className="text-2xl font-bold text-center">Patient Login</h2>
        <p className="text-center text-gray-500 mt-1">
          Access your dialysis bookings
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mt-6">
            <label className="block text-sm font-medium flex justify-between">
              Email Address *
              {isEmailValid === true && <span className="text-green-600 text-xs flex items-center gap-1"><CheckCircle size={12}/> Valid</span>}
              {isEmailValid === false && <span className="text-red-500 text-xs flex items-center gap-1"><XCircle size={12}/> Invalid Email</span>}
            </label>
            <div className="relative">
                <input
                    type="email"
                    required
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="your@email.com"
                    className={`w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        isEmailValid === false ? "border-red-300 focus:ring-red-200" : 
                        isEmailValid === true ? "border-green-300 focus:ring-green-200" : 
                        "focus:ring-teal-500"
                    }`}
                />
            </div>
          </div>

          {/* Password */}
          <div className="mt-4">
             <label className="block text-sm font-medium flex justify-between">
                Password *
                {isPasswordValid === true && <span className="text-green-600 text-xs flex items-center gap-1"><CheckCircle size={12}/> Good</span>}
                {isPasswordValid === false && <span className="text-red-500 text-xs flex items-center gap-1"><XCircle size={12}/> Too Short</span>}
             </label>
             <div className="relative">
                <input
                    type="password"
                    required
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="Enter your password"
                    className={`w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        isPasswordValid === false ? "border-red-300 focus:ring-red-200" : 
                        isPasswordValid === true ? "border-green-300 focus:ring-green-200" : 
                        "focus:ring-teal-500"
                    }`}
                />
             </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50 transition-all transform active:scale-95"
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
