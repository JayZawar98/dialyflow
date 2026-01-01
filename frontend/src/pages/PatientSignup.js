import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import Footer from "../components/Footer";
/* ✅ NEW: Feedback Imports */
import { CheckCircle, XCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function PatientSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "MALE",
    serologyStatus: "NEGATIVE",
    dialysisFrequency: 3,
  });
  
  // Validation States
  const [passwordsMatch, setPasswordsMatch] = useState(null); 
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => {
      const newData = { ...prev, [name]: name === "dialysisFrequency" ? parseInt(value) : value };
      
      // Real-time password match check
      if (name === "confirmPassword" || name === "password") {
         const p = name === "password" ? value : prev.password;
         const cp = name === "confirmPassword" ? value : prev.confirmPassword;
         if (p && cp) setPasswordsMatch(p === cp);
         else setPasswordsMatch(null);
      }
      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      const res = await api.post("/auth/register", registerData);

      if (res.status === 201) {
        localStorage.setItem("patientId", res.data.patientId);
        localStorage.setItem("patientName", formData.fullName);
        
        toast.success("Account created successfully!");
        navigate("/onboarding/medical");
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20 px-4 transition-all">
        <Link
          to="/"
          className="mb-6 text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
        >
          ← Back to Home
        </Link>

        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-10 animate-in fade-in zoom-in duration-300">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Create Patient <br /> Account
          </h1>

          <p className="text-sm text-gray-500 text-center mt-3">
            Join DialyFlow to book your appointments
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-medium">Full Name *</label>
              <input
                name="fullName"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email Address *</label>
              <input
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Mobile Number *</label>
              <input
                name="mobile"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                placeholder="9876543210"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Age *</label>
                <input
                  name="age"
                  type="number"
                  required
                  className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                  placeholder="e.g. 45"
                  value={formData.age}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Gender *</label>
                <select
                  name="gender"
                  className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Serology Status</label>
                <select
                  name="serologyStatus"
                  className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                  value={formData.serologyStatus}
                  onChange={handleChange}
                >
                  <option value="NEGATIVE">Negative</option>
                  <option value="HCV_POS">HCV Pos</option>
                  <option value="HBV_POS">HBV Pos</option>
                  <option value="HIV_POS">HIV Pos</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Sessions/Week</label>
                <input
                  name="dialysisFrequency"
                  type="number"
                  min="1"
                  max="7"
                  className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                  value={formData.dialysisFrequency}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Password *</label>
              <input
                name="password"
                type="password"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all"
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
               <label className="text-sm font-medium flex justify-between">
                 Confirm Password *
                 {passwordsMatch === true && <span className="text-green-600 text-xs flex items-center gap-1"><CheckCircle size={12}/> Match</span>}
                 {passwordsMatch === false && <span className="text-red-500 text-xs flex items-center gap-1"><XCircle size={12}/> Mismatch</span>}
               </label>
              <input
                name="confirmPassword"
                type="password"
                required
                 className={`mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 transition-all ${
                     passwordsMatch === false ? "border-red-300 focus:ring-red-200" : 
                     passwordsMatch === true ? "border-green-300 focus:ring-green-200" : 
                     "focus:ring-teal-500"
                 }`}
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold hover:bg-teal-700 disabled:opacity-50 transition-all transform active:scale-95"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="text-sm text-center">
              Already have an account?{" "}
              <Link to="/patient-login" className="text-teal-600 font-medium hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
