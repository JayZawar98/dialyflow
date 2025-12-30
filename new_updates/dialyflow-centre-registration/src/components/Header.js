export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-2">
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

          <span className="text-lg font-semibold text-gray-900">
            DialyFlow
          </span>
        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-gray-900">
            How It Works
          </span>
          <span className="cursor-pointer hover:text-gray-900">
            For Patients
          </span>
          <span className="cursor-pointer hover:text-gray-900">
            For Centres
          </span>
          <span className="cursor-pointer hover:text-gray-900">
            Contact
          </span>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-6 text-sm">
          <span className="text-teal-600 cursor-pointer hover:underline">
            Patient Login
          </span>
          <span className="text-teal-600 cursor-pointer hover:underline">
            Centre Login
          </span>
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md font-medium">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
