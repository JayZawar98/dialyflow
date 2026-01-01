import { useNavigate } from "react-router-dom";
import { HomeIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full flex flex-col items-center animate-in fade-in zoom-in duration-300">
        <div className="bg-red-50 p-4 rounded-full mb-6">
          <ExclamationTriangleIcon className="w-16 h-16 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        
        <p className="text-gray-600 mb-8 max-w-sm">
          Oops! The page you are looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-all active:scale-95 shadow-md shadow-teal-100"
        >
          <HomeIcon className="w-5 h-5" />
          Back to Home
        </button>
      </div>

      <div className="mt-8 text-sm text-gray-400">
        © 2025 DialyFlow. All rights reserved.
      </div>
    </div>
  );
}
