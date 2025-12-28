import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, LogOut, Activity, Clock, Users, Calendar
} from "lucide-react";
import api from "../api/api";
import Footer from "../components/Footer";

export default function CentreDashboard() {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState("");
  const [centreName, setCentreName] = useState("");
  const [centreId, setCentreId] = useState(null);

  // --- STATE ---
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedCentreId = localStorage.getItem("centreId");

    if (!token || !storedCentreId) {
      navigate("/centre-login");
      return;
    }

    setCentreId(storedCentreId);
    setAdminName(localStorage.getItem("adminName") || "Admin");
    setCentreName(localStorage.getItem("centreName") || "Medical Centre");

    fetchDashboardData(storedCentreId);
  }, [navigate]);

  const fetchDashboardData = async (id) => {
    setLoading(true);
    try {
      const appointmentsRes = await api.get(`/bookings/centre/${id}`);
      if (appointmentsRes.data.status === "success") {
        setAppointments(appointmentsRes.data.appointments);
      }

      const centreRes = await api.get(`/centre/${id}`);
      setMachines(centreRes.data.centre_machines || []);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-slate-50">

      {/* SIDEBAR */}
      <aside className="w-64 bg-teal-800 text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-teal-700">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Activity className="h-6 w-6" />
            DialyFlow
          </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-teal-700 text-white">
            <LayoutDashboard /> <span>Overview</span>
          </button>
        </nav>
        <div className="p-4 border-t border-teal-700">
          <button onClick={handleLogout} className="flex items-center gap-3 text-teal-100 hover:text-white transition w-full p-2">
            <LogOut size={20} /> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-8 mb-20">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500">{centreName} · Welcome, {adminName}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/centre-onboarding")}
              className="bg-white border border-teal-600 text-teal-600 px-4 py-2 rounded-lg font-medium hover:bg-teal-50"
            >
              Manage Profile
            </button>
          </div>
        </header>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <h3 className="text-2xl font-bold text-teal-600">{appointments.length}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Active Machines</p>
            <h3 className="text-2xl font-bold text-teal-600">{machines.length}</h3>
          </div>
        </div>

        {/* APPOINTMENTS SECTION */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-700">Recent Appointments</h2>
          </div>

          {loading ? (
            <div className="text-center py-12">Loading data...</div>
          ) : appointments.length === 0 ? (
            <div className="bg-white p-12 rounded-xl text-center border border-dashed border-gray-300">
              <p className="text-gray-500">No appointments found yet.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                  <tr>
                    <th className="px-6 py-4">Patient</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Shift</th>
                    <th className="px-6 py-4">Chair</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {appointments.map((apt) => (
                    <tr key={apt.appointment_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-bold">{apt.patient?.full_name}</p>
                        <p className="text-xs text-gray-500">{apt.patient?.mobile}</p>
                      </td>
                      <td className="px-6 py-4">{new Date(apt.appointment_date).toDateString()}</td>
                      <td className="px-6 py-4"><span className="capitalize">{apt.slot_time}</span></td>
                      <td className="px-6 py-4">{apt.chair?.chair_number}</td>
                      <td className="px-6 py-4">
                        <span className={`${apt.status === "CONFIRMED" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                          } px-3 py-1 rounded-full text-xs font-bold`}>
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
