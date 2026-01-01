import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
  DocumentArrowUpIcon,
  ChartBarIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import api from "../api/api";
import Footer from "../components/Footer";
import BookingSkeleton from "../components/BookingSkeleton";

export default function Dashboard() {

  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const patientName = localStorage.getItem("patientName") || "Patient";
  const patientId = localStorage.getItem("patientId");

  useEffect(() => {
    if (patientId) {
      fetchBookings();
    }
  }, [patientId]);

  const fetchBookings = async () => {
    try {
      const res = await api.get(`/bookings/patient/${patientId}`);
      if (res.data.status === "success") {
        setBookings(res.data.bookings);
      }
    } catch (err) {
      console.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const nextBooking = bookings.length > 0 ? bookings[0] : null;

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {patientName}
        </h1>
        <p className="text-gray-600 mt-1">
          Manage your dialysis sessions and health records
        </p>

        {/* Top cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {/* Upcoming Dialysis */}
          <div className="bg-teal-500 text-white rounded-xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm opacity-90">Upcoming Dialysis</p>
              <h2 className="text-2xl font-bold mt-1">
                {nextBooking ? new Date(nextBooking.appointment_date).toLocaleDateString() : "No session"}
              </h2>
              <p className="text-sm mt-1 capitalize">{nextBooking ? nextBooking.slot_time : "Book a slot today"}</p>
            </div>
            <CalendarDaysIcon className="w-10 h-10 opacity-90" />
          </div>

          {/* Next Appointment Chair */}
          <div className="bg-white rounded-xl p-6 shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Selected Chair</p>
              <h2 className="text-xl font-bold mt-1">
                {nextBooking ? nextBooking.chair.chair_number : "None"}
              </h2>
              <p className="text-sm text-gray-600">Standard Ward</p>
            </div>
            <ClockIcon className="w-10 h-10 text-teal-500" />
          </div>

          {/* Centre */}
          <div className="bg-white rounded-xl p-6 shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Centre Status</p>
              <h2 className="text-xl font-bold mt-1">Active Partnership</h2>
              <p className="text-sm text-gray-600">Mumbai West</p>
            </div>
            <MapPinIcon className="w-10 h-10 text-teal-500" />
          </div>
        </div>

        {/* Book button */}
        <button
          onClick={() => navigate("/book-dialysis")}
          className="mt-8 bg-teal-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-teal-700 shadow-md transition-all active:scale-95"
        >
          Book Dialysis Session
        </button>

        {/* Middle section */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <button
              onClick={() => navigate("/onboarding/reports")}
              className="w-full flex items-center gap-3 border rounded-lg px-4 py-3 mb-3 hover:bg-gray-50"
            >
              <DocumentArrowUpIcon className="w-5 h-5 text-teal-600" />
              <span>Update Medical Data</span>
            </button>
            <button
              onClick={() => navigate("/dialysis-history")}
              className="w-full flex items-center gap-3 border rounded-lg px-4 py-3 mb-3 hover:bg-gray-50"
            >
              <ChartBarIcon className="w-5 h-5 text-teal-600" />
              <span>View Full History</span>
            </button>
            <button
              onClick={() => navigate("/profile-settings")}
              className="w-full flex items-center gap-3 border rounded-lg px-4 py-3 hover:bg-gray-50"
            >
              <Cog6ToothIcon className="w-5 h-5 text-teal-600" />
              <span>Profile Settings</span>
            </button>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="font-semibold mb-1">Recent Booking History</h3>
            <p className="text-sm text-gray-500 mb-4">Your confirmed dialysis appointments</p>
            <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
              {loading ? (
                <>
                  <BookingSkeleton />
                  <BookingSkeleton />
                  <BookingSkeleton />
                </>
              ) : bookings.length === 0 ? (
                <p className="text-sm text-gray-400">No bookings yet.</p>
              ) : (
                bookings.map((b) => (
                  <div key={b.appointment_id} className="border rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium">{new Date(b.appointment_date).toDateString()}</p>
                      <p className="text-sm text-gray-600 capitalize">
                        Chair: {b.chair.chair_number} · {b.slot_time}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${b.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                      {b.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
