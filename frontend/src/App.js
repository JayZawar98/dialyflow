import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";

import LandingPage from "./pages/LandingPage";
import PatientSignup from "./pages/PatientSignup";
import PatientLogin from "./pages/PatientLogin";
import CentreLogin from "./pages/CentreLogin";
import CentreSignup from "./pages/CentreSignup";

import MedicalProfile from "./pages/onboarding/MedicalProfile";
import DialysisPrescription from "./pages/onboarding/DialysisPrescription";
import UploadReports from "./pages/onboarding/UploadReports";
import InsuranceEmergency from "./pages/onboarding/InsuranceEmergency";
import CentreOnboarding from "./pages/onboarding/CentreOnboarding";

import Dashboard from "./pages/Dashboard";
import CentreDashboard from "./pages/CentreDashboard";
import BookDialysisSession from "./pages/BookDialysisSession";
import CentreDetails from "./pages/CentreDetails";

/* ✅ NEW IMPORTS */
import QuickBook from "./pages/QuickBook";
import Payment from "./pages/Payment";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import RegisterCentre from "./pages/registration/RegisterCentre";
import Success from "./pages/registration/Success";
import VerifyCentre from "./pages/VerifyCentre";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";

import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Navbar />

      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth */}
        <Route path="/patient-signup" element={<PatientSignup />} />
        <Route path="/patient-login" element={<PatientLogin />} />
        <Route path="/centre-login" element={<CentreLogin />} />
        <Route path="/centre-signup" element={<CentreSignup />} />
        <Route path="/contact" element={<Contact />} />

        {/* Onboarding */}
        <Route path="/onboarding/medical" element={<MedicalProfile />} />
        <Route
          path="/onboarding/prescription"
          element={<DialysisPrescription />}
        />
        <Route path="/onboarding/reports" element={<UploadReports />} />
        <Route
          path="/onboarding/insurance"
          element={<InsuranceEmergency />}
        />
        <Route path="/centre-onboarding" element={<CentreOnboarding />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/centre-dashboard" element={<CentreDashboard />} />

        {/* Admin Portal */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Book Dialysis (Search Page) */}
        <Route path="/book-dialysis" element={<BookDialysisSession />} />

        {/* Quick Book Page */}
        <Route path="/book-dialysis/:centreId" element={<QuickBook />} />

        {/* Payment Page */}
        <Route path="/payment" element={<Payment />} />

        {/* Centre Details */}
        <Route path="/centre/:centreId" element={<CentreDetails />} />

        {/* New Centre Registration Flow */}
        <Route path="/register-centre" element={<RegisterCentre />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin/verify/:centreId" element={<VerifyCentre />} />

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
