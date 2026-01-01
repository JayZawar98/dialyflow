import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { User, LogOut, Menu, X, ChevronDown, Calendar, FileText } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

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

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    if (user?.role === "PATIENT") navigate("/dashboard");
    else if (user?.role === "CENTRE") navigate("/centre-dashboard");
    else if (user?.role === "ADMIN") navigate("/admin-dashboard");
    setIsMobileMenuOpen(false); // also close mobile menu if open
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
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

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-8 text-gray-600 font-medium">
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

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-4">
          {user ? (
             <div className="relative" ref={dropdownRef}>
               <button 
                 onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                 className="flex items-center gap-2 text-gray-700 font-medium hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
               >
                 <div className="w-8 h-8 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center font-bold">
                    {user.name.charAt(0).toUpperCase()}
                 </div>
                 <span>{user.name}</span>
                 <ChevronDown size={16} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
               </button>

               {/* Dropdown Menu */}
               {isDropdownOpen && (
                 <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-in fade-in zoom-in duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 mb-1">
                      <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                    </div>

                    <Link 
                      to="/dashboard" 
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-teal-600"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <Calendar size={16} />
                      <span>My Dashboard</span>
                    </Link>
                    
                    {user.role === 'PATIENT' && (
                       <Link 
                        to="/onboarding/reports" 
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-teal-600"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <FileText size={16} />
                        <span>Medical Records</span>
                      </Link>
                    )}

                    <div className="border-t border-gray-50 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut size={16} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                 </div>
               )}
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

        {/* Mobile Menu Button - Visible only on mobile */}
        <div className="xl:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg absolute w-full left-0 top-full flex flex-col gap-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-4 text-gray-600 font-medium">
            <Link to="/" className="hover:text-teal-600" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</Link>
            <Link to="/#how" className="hover:text-teal-600">How It Works</Link>
            <Link to="/#patients" className="hover:text-teal-600">For Patients</Link>
            <Link to="/#centres" className="hover:text-teal-600">For Centres</Link>
            <Link to="/book-dialysis" className="hover:text-teal-600">Find Centres</Link>
            <Link to="/contact" className="hover:text-teal-600">Contact</Link>
          </nav>
          
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
            {user ? (
               <div className="flex flex-col gap-3">
                 <button
                  onClick={handleProfileClick}
                  className="flex items-center gap-2 text-teal-700 font-semibold bg-teal-50 px-4 py-3 rounded-lg justify-center w-full"
                >
                  <User size={18} />
                  <span>{user.name}</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg font-medium justify-center w-full"
                >
                   <LogOut size={18} />
                   <span>Logout</span>
                </button>
               </div>
            ) : (
              <>
                <Link
                  to="/patient-login"
                  className="text-center px-4 py-3 rounded-lg text-teal-600 font-medium bg-teal-50 hover:bg-teal-100"
                >
                  Patient Login
                </Link>
                <Link
                  to="/centre-login"
                  className="text-center px-4 py-3 rounded-lg text-teal-600 font-medium bg-teal-50 hover:bg-teal-100"
                >
                  Centre Login
                </Link>
                <Link
                  to="/admin-login"
                  className="text-center bg-teal-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-teal-700 shadow-sm"
                >
                  Admin
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
