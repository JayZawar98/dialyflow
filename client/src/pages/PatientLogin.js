import { useNavigate, Link } from "react-router-dom";

export default function PatientLogin() {
  const navigate = useNavigate();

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

        {/* Email */}
        <label className="block mt-6 text-sm font-medium">
          Email Address *
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        {/* Password */}
        <label className="block mt-4 text-sm font-medium">
          Password *
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mt-2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700"
        >
          Login
        </button>

        <p className="text-center text-sm mt-6">
          Don&apos;t have an account?{" "}
          <Link
            to="/patient-signup"
            className="text-teal-600 font-medium hover:underline"
          >
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
}
