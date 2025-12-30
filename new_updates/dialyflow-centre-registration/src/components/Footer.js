export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Heartbeat / ECG line */}
                  <polyline points="3 12 7 12 10 5 14 19 17 12 21 12" />
                </svg>
              </div>

              <span className="text-lg font-semibold text-white">
                DialyFlow
              </span>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Making dialysis accessible for travelling patients across India.
              Book verified centres with confidence.
            </p>

            <p className="text-sm">support@dialyflow.com</p>
            <p className="text-sm">+91 1800 123 456</p>
          </div>

          {/* FOR PATIENTS */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              For Patients
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Find Centres</li>
              <li>Book Dialysis</li>
              <li>Track History</li>
              <li>Upload Reports</li>
            </ul>
          </div>

          {/* FOR CENTRES */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              For Centres
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Register Centre</li>
              <li>Dashboard</li>
              <li>Manage Bookings</li>
              <li>Pricing</li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © 2025 DialyFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
