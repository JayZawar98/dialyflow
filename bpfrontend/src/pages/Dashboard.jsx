import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import api from "../api/axiosInstance";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, token, clearAuth } = useAuthStore();

  const [date, setDate] = useState("");
  const [slotTime, setSlotTime] = useState("morning");
  const [availableChairs, setAvailableChairs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!token || !user) {
      navigate("/dashboardLogin");
    }
  }, [token, user, navigate]);

  const handleLogout = () => {
    clearAuth();
    navigate("/");
  };

  const checkAvailability = async () => {
    if (!date) {
      setMsg({ type: "error", text: "Please select a date." });
      return;
    }
    setLoading(true);
    setMsg({ type: "", text: "" });
    setAvailableChairs([]);

    try {
      const res = await api.post("/bookings/available-slots", {
        patientId: user.id,
        date,
        slotTime
      });

      if (res.data.status === "success") {
        setAvailableChairs(res.data.availableChairs);
        if (res.data.availableChairs.length === 0) {
          setMsg({ type: "info", text: "No chairs available for this slot. Please try another time." });
        }
      }
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "Failed to fetch availability." });
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (chairId) => {
    if (!confirm("Are you sure you want to book this chair?")) return;

    setBookingLoading(true);
    setMsg({ type: "", text: "" });

    try {
      const res = await api.post("/bookings/confirm", {
        patientId: user.id,
        chairId,
        date,
        slotTime
      });

      setMsg({ type: "success", text: res.data.message });
      // Refresh list to remove the booked chair
      checkAvailability();
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: err.response?.data?.error || "Booking failed." });
    } finally {
      setBookingLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div>
      {/* Header */}
      <header className="card" style={{ borderRadius: 0, padding: "1rem 2rem", marginBottom: "2rem" }}>
        <div className="container flex justify-between items-center" style={{ padding: 0 }}>
          <div>
            <h2 style={{ color: "var(--primary-dark)" }}>BP Dialysis Center</h2>
            <p style={{ margin: 0, fontSize: "0.9rem" }}>Welcome, <b>{user.name}</b></p>
          </div>
          <div className="flex items-center gap-4">
            <span className={`status-badge ${user.serology === 'NEGATIVE' ? 'info' : 'warning'}`}>
              Status: {user.serology}
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      <main className="container">

        {/* Booking Controls */}
        <section className="card">
          <h3 className="mb-4">Book an Appointment</h3>

          <div className="flex gap-4" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
              <label className="label">Date</label>
              <input
                type="date"
                className="input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
              <label className="label">Session Slot</label>
              <select
                className="select"
                value={slotTime}
                onChange={(e) => setSlotTime(e.target.value)}
              >
                <option value="morning">Morning (08:00 - 12:00)</option>
                <option value="afternoon">Afternoon (13:00 - 17:00)</option>
                <option value="evening">Evening (18:00 - 22:00)</option>
              </select>
            </div>
            <button
              className="btn btn-primary"
              onClick={checkAvailability}
              disabled={loading}
              style={{ height: '46px' }}
            >
              {loading ? <span className="spinner"></span> : "Find Slots"}
            </button>
          </div>
        </section>

        {/* Messages */}
        {msg.text && (
          <div className={`mt-4 status-badge ${msg.type === 'error' ? 'danger' : (msg.type === 'success' ? 'info' : 'warning')}`}
            style={{ display: 'block', padding: '1rem', textAlign: 'center', fontSize: '1rem' }}>
            {msg.text}
          </div>
        )}

        {/* Output Grid */}
        {availableChairs.length > 0 && (
          <div className="mt-4">
            <h3 className="mb-4">Available Chairs (Safe for {user.serology})</h3>
            <div className="chair-grid">
              {availableChairs.map(chair => (
                <div key={chair.chair_id} className="chair-card" onClick={() => !bookingLoading && handleBook(chair.chair_id)}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>💺</div>
                  <div style={{ fontWeight: "bold" }}>{chair.chair_number}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{chair.ward_name}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
