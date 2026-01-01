import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import Footer from "../components/Footer";

export default function CentreSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    centreName: "",
    registrationNo: "",
    contactPerson: "",
    email: "",
    mobile: "",
    city: "",
    state: "Maharashtra",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/register-centre", formData);
      if (res.status === 201) {
        localStorage.setItem("centreId", res.data.centreId);
        localStorage.setItem("centreName", formData.centreName);
        localStorage.setItem("adminName", formData.contactPerson);
        navigate("/centre-onboarding");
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

        <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900">
              Partner with DialyFlow
            </h1>
            <p className="text-gray-500 mt-2">
              List your dialysis centre and manage bookings effortlessly
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium">Centre Name</label>
              <input
                name="centreName"
                className="mt-1 w-full rounded-xl border px-4 py-3"
                placeholder="Your Dialysis Centre Name"
                required
                value={formData.centreName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Registration Number</label>
              <input
                name="registrationNo"
                className="mt-1 w-full rounded-xl border px-4 py-3"
                placeholder="Medical Registration No."
                required
                value={formData.registrationNo}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Contact Person</label>
              <input
                name="contactPerson"
                className="mt-1 w-full rounded-xl border px-4 py-3"
                placeholder="Dr. John Doe"
                required
                value={formData.contactPerson}
                onChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  name="email"
                  type="email"
                  className="mt-1 w-full rounded-xl border px-4 py-3"
                  placeholder="centre@example.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Mobile</label>
                <input
                  name="mobile"
                  className="mt-1 w-full rounded-xl border px-4 py-3"
                  placeholder="+91 22 1234 5678"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">City</label>
                <input
                  name="city"
                  className="mt-1 w-full rounded-xl border px-4 py-3"
                  placeholder="Mumbai"
                  required
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-medium">State</label>
                <select
                  name="state"
                  className="mt-1 w-full rounded-xl border px-4 py-3"
                  value={formData.state}
                  onChange={handleChange}
                >
                  <option value="">Select State</option>
                  {[
                    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
                    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
                    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
                    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
                    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
                    "Uttar Pradesh", "Uttarakhand", "West Bengal",
                    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
                    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
                  ].map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Admin Password</label>
              <input
                name="password"
                type="password"
                className="mt-1 w-full rounded-xl border px-4 py-3"
                placeholder="Create Admin Password"
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <label className="flex gap-2 text-sm text-gray-600">
              <input type="checkbox" required />I agree to the Terms of Service
            </label>
            <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-sm">
              Your application will be reviewed within 2–3 business days.
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? "Registering..." : "Submit Application"}
            </button>
            <p className="text-center text-sm text-gray-600">
              Already registered?{" "}
              <Link to="/centre-login" className="text-teal-600 font-medium">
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