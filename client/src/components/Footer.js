import logo from "../assets/logo.png";
import {
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function Footer() {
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
          <ul className="space-y-2 text-sm">
            <li>Find Centres</li>
            <li>Book Dialysis</li>
            <li>Track History</li>
            <li>Upload Reports</li>
          </ul>
        </div>

        {/* For Centres */}
        <div>
          <h4 className="text-white font-semibold mb-4">For Centres</h4>
          <ul className="space-y-2 text-sm">
            <li>Register Centre</li>
            <li>Dashboard</li>
            <li>Manage Bookings</li>
            <li>Pricing</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1E293B] mt-12 py-6 text-center text-sm">
        © 2025 DialyFlow. All rights reserved.
      </div>
    </footer>
  );
}
