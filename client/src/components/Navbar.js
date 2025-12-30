import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const patientName = localStorage.getItem("patientName");
    const centreName = localStorage.getItem("centreName");
    const adminName = localStorage.getItem("adminName");

    if (token) {
      if (patientName) {
        setUser({ name: patientName, role: "PATIENT" });
      } else if (centreName) {
        setUser({ name: centreName, role: "CENTRE" });
      } else if (adminName) {
        setUser({ name: adminName, role: "ADMIN" });
      }
    } else {
      setUser(null);
    }
  }, [location]);

  const handleProfileClick = () => {
    if (user?.role === "PATIENT") navigate("/dashboard");
    else if (user?.role === "CENTRE") navigate("/centre-dashboard");
    else if (user?.role === "ADMIN") navigate("/admin-dashboard");
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/");
  };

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
          <Link
            to="/"
            className="hover:text-gray-900"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Home
          </Link>
          <Link to="/#how" className="hover:text-gray-900">How It Works</Link>
          <Link to="/#patients" className="hover:text-gray-900">For Patients</Link>
          <Link to="/#centres" className="hover:text-gray-900">For Centres</Link>
          <Link to="/book-dialysis" className="hover:text-gray-900">Find Centres</Link>
          <Link to="/contact" className="hover:text-gray-900">Contact</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <button
                onClick={handleProfileClick}
                className="flex items-center gap-2 text-teal-700 font-semibold bg-teal-50 px-4 py-2 rounded-lg hover:bg-teal-100 transition-colors"
              >
                <User size={18} />
                <span>{user.name}</span>
              </button>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/patient-login"
                className="px-4 py-2 rounded-lg text-teal-600 font-medium hover:bg-teal-50"
              >
                Patient Login
              </Link>

              <Link
                to="/centre-login"
                className="px-4 py-2 rounded-lg text-teal-600 font-medium hover:bg-teal-50"
              >
                Centre Login
              </Link>

              <Link
                to="/admin-login"
                className="bg-teal-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-teal-700 shadow-sm transition-all"
              >
                Admin
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
