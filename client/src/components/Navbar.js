import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="DialyFlow" className="h-9 w-auto" />
          <span className="text-xl font-semibold text-gray-900">
            DialyFlow
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <Link to="/#home" className="hover:text-gray-900">Home</Link>
          <Link to="/#how" className="hover:text-gray-900">How It Works</Link>
          <Link to="/#patients" className="hover:text-gray-900">For Patients</Link>
          <Link to="/#centres" className="hover:text-gray-900">For Centres</Link>
          <Link to="/contact" className="hover:text-gray-900">Contact</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            to="/patient-login"
            className="px-4 py-2 rounded-lg text-teal-600 font-medium hover:bg-teal-50"
          >
            Patient Login
          </Link>

          <Link
            to="/centre-login"
            className="bg-teal-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-teal-700"
          >
            Centre Login
          </Link>
        </div>
      </div>
    </header>
  );
}
