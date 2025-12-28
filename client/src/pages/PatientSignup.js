import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import Footer from "../components/Footer";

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
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "dialysisFrequency" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      const res = await api.post("/auth/register", registerData);

      if (res.status === 201) {
        // We'll need to login automatically or redirect to login.
        // For now, let's assume we can login or just save the patientId
        localStorage.setItem("patientId", res.data.patientId);
        localStorage.setItem("patientName", formData.fullName);
        navigate("/onboarding/medical");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20 px-4">
        <Link
          to="/"
          className="mb-6 text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
        >
          ← Back to Home
        </Link>

        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-10">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Create Patient <br /> Account
          </h1>

          <p className="text-sm text-gray-500 text-center mt-3">
            Join DialyFlow to book your appointments
          </p>

          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-medium">Full Name *</label>
              <input
                name="fullName"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3"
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
                className="mt-2 w-full rounded-xl border px-4 py-3"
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
                className="mt-2 w-full rounded-xl border px-4 py-3"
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
                  className="mt-2 w-full rounded-xl border px-4 py-3"
                  placeholder="e.g. 45"
                  value={formData.age}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Gender *</label>
                <select
                  name="gender"
                  className="mt-2 w-full rounded-xl border px-4 py-3"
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
                  className="mt-2 w-full rounded-xl border px-4 py-3"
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
                  className="mt-2 w-full rounded-xl border px-4 py-3"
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
                className="mt-2 w-full rounded-xl border px-4 py-3"
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Confirm Password *</label>
              <input
                name="confirmPassword"
                type="password"
                required
                className="mt-2 w-full rounded-xl border px-4 py-3"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="text-sm text-center">
              Already have an account?{" "}
              <Link to="/patient-login" className="text-teal-600 font-medium">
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
