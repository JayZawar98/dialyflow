import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  CalendarIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import api from "../api/api";
import Footer from "../components/Footer";

const SHIFTS = [
  { label: "Morning", time: "6:00 AM - 10:00 AM", value: "morning" },
  { label: "Afternoon", time: "10:00 AM - 2:00 PM", value: "afternoon" },
  { label: "Evening", time: "6:00 PM - 10:00 PM", value: "evening" },
];

export default function QuickBook() {
  const { centreId } = useParams();
  const navigate = useNavigate();

  const [centre, setCentre] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedShift, setSelectedShift] = useState(SHIFTS[0]);
  const [availableChairs, setAvailableChairs] = useState([]);
  const [selectedChair, setSelectedChair] = useState(null);
  const [loading, setLoading] = useState(true); // Changed initial state to true for initial centre/slot loading
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  const patientId = localStorage.getItem("patientId");

  useEffect(() => {
    fetchCentre();
  }, [centreId]);

  useEffect(() => {
    if (centre && selectedDate && selectedShift) {
      fetchAvailableSlots();
    }
  }, [centre, selectedDate, selectedShift]);

  const fetchCentre = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/centre/${centreId}`);
      setCentre(res.data);
    } catch (err) {
      setError("Failed to fetch centre details.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableSlots = async () => {
    if (!patientId || !centre) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/bookings/available-slots", {
        patientId: parseInt(patientId),
        centreId: parseInt(centreId), // Use parsed centreId from params
        date: selectedDate,
        slotTime: selectedShift.value,
      });
      setAvailableChairs(res.data.availableChairs);
      setSelectedChair(null);
    } catch (err) {
      setError("Failed to fetch slots. Make sure your medical profile is complete.");
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToPayment = () => {
    if (!selectedChair) {
      setError("Please select a chair first.");
      return;
    }
    if (!centre) {
      setError("Centre details not loaded. Please try again.");
      return;
    }

    navigate("/payment", {
      state: {
        patientId,
        centreId,
        centreName: centre.name,
        date: selectedDate,
        slotTime: selectedShift.value,
        chairId: selectedChair.chair_id,
        chairNumber: selectedChair.chair_number,
        amount: price
      }
    });
  };

  if (loading && !centre && !error) return <div className="text-center py-20">Loading centre...</div>;
  if (!centre && error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!centre) return <div className="text-center py-20 text-gray-500">Centre details could not be loaded.</div>; // Fallback if centre is null but no specific error

  const price = centre.centre_services?.[0]?.service_pricing?.[0]?.price || 2500;

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-6 py-10 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold">Book Dialysis Session</h1>
        <p className="text-gray-600 mt-1">{centre.name} · {centre.city}</p>

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Select Date */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <CalendarIcon className="w-5 h-5 text-teal-500" />
                Select Date
              </h3>
              <input
                type="date"
                className="w-full border rounded-xl p-3"
                value={selectedDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            {/* Select Shift */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <ClockIcon className="w-5 h-5 text-teal-500" />
                Select Shift
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {SHIFTS.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setSelectedShift(s)}
                    className={`border rounded-lg p-4 text-center ${selectedShift.value === s.value
                      ? "border-teal-500 bg-teal-50"
                      : ""
                      }`}
                  >
                    <p className="font-medium">{s.label}</p>
                    <p className="text-xs text-gray-500">{s.time}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Available Chairs */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold mb-4">Available Chairs</h3>
              {loading ? (
                <div className="text-center py-10">Searching for slots...</div>
              ) : error ? (
                <div className="text-red-500 text-sm">{error}</div>
              ) : availableChairs.length === 0 ? (
                <div className="text-gray-500 text-sm text-center py-6">No available chairs for this slot.</div>
              ) : (
                <div className="grid grid-cols-4 gap-4">
                  {availableChairs.map((chair) => (
                    <button
                      key={chair.chair_id}
                      onClick={() => setSelectedChair(chair)}
                      className={`border rounded-xl p-4 text-center transition ${selectedChair?.chair_id === chair.chair_id
                        ? "bg-teal-600 text-white border-teal-600"
                        : "hover:border-teal-400"
                        }`}
                    >
                      <div className="text-2xl mb-1">💺</div>
                      <div className="font-bold text-sm tracking-wide">{chair.chair_number}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SUMMARY */}
          <div className="bg-white rounded-xl shadow p-6 h-fit sticky top-24">
            <h3 className="font-semibold mb-4">Booking Summary</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Centre</span>
                <span className="font-medium">{centre.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="font-medium">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shift</span>
                <span className="font-medium">{selectedShift.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Chair</span>
                <span className="font-medium text-teal-600">{selectedChair ? selectedChair.chair_number : 'Not selected'}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span>₹{price}</span>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              disabled={!selectedChair || bookingLoading}
              className="mt-8 w-full bg-teal-600 text-white py-4 rounded-xl font-bold hover:bg-teal-700 disabled:opacity-50 shadow-lg shadow-teal-100 transition-all active:scale-[0.98]"
            >
              {bookingLoading ? "Processing..." : "Confirm & Pay"}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
