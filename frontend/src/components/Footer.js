import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import {
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";



export default function Footer() {
  const navigate = useNavigate();

  const handlePrivateLink = (path) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/patient-login", {
        state: { alertMessage: "Please login to access this feature." }
      });
    } else {
      navigate(path);
    }
  };
  return (
    <footer className="bg-footerBg text-[#CBD5E1] pt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <img src={logo} alt="DialyFlow" className="h-8 mb-4" />
          <p className="text-sm">
            Making dialysis accessible for travelling patients across India.
            Book verified centres with confidence.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <EnvelopeIcon className="w-4 h-4" />
              support@dialyflow.com
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-4 h-4" />
              +91 1800 123 456
            </div>
          </div>
        </div>

        {/* For Patients */}
        <div>
          <h4 className="text-white font-semibold mb-4">For Patients</h4>
          <ul className="space-y-2 text-sm flex flex-col">
            <Link to="/book-dialysis" className="hover:text-teal-400 transition-colors">Find Centres</Link>
            <Link to="/book-dialysis" className="hover:text-teal-400 transition-colors">Book Dialysis</Link>

            <button
              onClick={() => handlePrivateLink('/dashboard')}
              className="text-left hover:text-teal-400 transition-colors"
            >
              Track History
            </button>

            <button
              onClick={() => handlePrivateLink('/onboarding/reports')}
              className="text-left hover:text-teal-400 transition-colors"
            >
              Upload Reports
            </button>
          </ul>
        </div>

        {/* For Centres */}
        <div>
          <h4 className="text-white font-semibold mb-4">For Centres</h4>
          <ul className="space-y-2 text-sm flex flex-col">
            <Link to="/register-centre" className="hover:text-teal-400 transition-colors">Register Centre</Link>
            <Link to="/centre-dashboard" className="hover:text-teal-400 transition-colors">Dashboard</Link>
            <Link to="/centre-dashboard" className="hover:text-teal-400 transition-colors">Manage Bookings</Link>
            <Link to="/register-centre" className="hover:text-teal-400 transition-colors">Pricing</Link>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm flex flex-col">
            <Link to="/" className="hover:text-teal-400 transition-colors">About Us</Link>
            <Link to="/" className="hover:text-teal-400 transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-teal-400 transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-teal-400 transition-colors">Contact</Link>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1E293B] mt-12 py-6 text-center text-sm">
        © 2025 DialyFlow. All rights reserved.
      </div>
    </footer>
  );
}
