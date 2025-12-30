import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, LogOut, Clock, Users, Calendar
} from "lucide-react";
import api from "../api/api";
import Footer from "../components/Footer";

export default function CentreDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState("");
  const [centreName, setCentreName] = useState("");
  const [centreId, setCentreId] = useState(null);

  // --- STATE ---
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [machines, setMachines] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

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

  // Helper to extract unique patients
  const getUniquePatients = () => {
    const patientsMap = new Map();
    appointments.forEach(apt => {
      if (apt.patient && !patientsMap.has(apt.patient_id)) {
        patientsMap.set(apt.patient_id, {
          id: apt.patient_id,
          name: apt.patient.full_name,
          mobile: apt.patient.mobile,
          lastVisit: apt.appointment_date,
          totalVisits: 1
        });
      } else if (apt.patient) {
        const p = patientsMap.get(apt.patient_id);
        p.totalVisits += 1;
        if (new Date(apt.appointment_date) > new Date(p.lastVisit)) {
          p.lastVisit = apt.appointment_date;
        }
      }
    });
    return Array.from(patientsMap.values());
  };

  const renderOverview = () => (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Quick Actions */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Key Metrics</h2>
        </div>
        <button
          onClick={() => navigate("/centre-onboarding")}
          className="bg-teal-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-teal-700 shadow-sm shadow-teal-200 transition-all active:scale-95 flex items-center gap-2"
        >
          <Users size={18} />
          Manage Profile
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Calendar size={100} className="text-teal-600" />
          </div>
          <div className="relative">
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-4">
              <Calendar size={24} />
            </div>
            <p className="text-sm font-medium text-gray-500">Total Bookings</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{appointments.length}</h3>
            <p className="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
              ↑ 12% <span className="text-gray-400 font-normal">from last month</span>
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <LayoutDashboard size={100} className="text-blue-600" />
          </div>
          <div className="relative">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
              <LayoutDashboard size={24} />
            </div>
            <p className="text-sm font-medium text-gray-500">Active Machines</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{machines.length}</h3>
            <p className="text-xs text-gray-500 mt-2 font-medium">
              Operational capacity
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Clock size={100} className="text-orange-600" />
          </div>
          <div className="relative">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4">
              <Clock size={24} />
            </div>
            <p className="text-sm font-medium text-gray-500">Pending Requests</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">
              {appointments.filter(a => a.status === 'PENDING').length}
            </h3>
            <p className="text-xs text-orange-600 mt-2 font-medium">
              Needs attention
            </p>
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Recent Appointments</h3>
          <button
            onClick={() => setActiveTab("appointments")}
            className="text-sm text-teal-600 font-medium hover:text-teal-700"
          >
            View All
          </button>
        </div>
        {renderAppointmentsTable(appointments.slice(0, 5))}
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        <div className="px-8 py-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">All Appointments</h3>
        </div>
        {renderAppointmentsTable(appointments)}
      </div>
    </div>
  );

  const renderPatients = () => {
    const uniquePatients = getUniquePatients();
    return (
      <div className="p-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
          <div className="px-8 py-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-900">Patient Directory</h3>
            <p className="text-sm text-gray-500 mt-1">Total Unique Patients: {uniquePatients.length}</p>
          </div>
          {uniquePatients.length === 0 ? (
            <div className="text-center py-16 text-gray-500">No patients found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase font-semibold tracking-wider">
                  <tr>
                    <th className="px-8 py-4">Patient Name</th>
                    <th className="px-8 py-4">Mobile</th>
                    <th className="px-8 py-4">Total Visits</th>
                    <th className="px-8 py-4">Last Visit</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {uniquePatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-5 font-semibold text-gray-900">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs">
                            {patient.name.charAt(0)}
                          </div>
                          {patient.name}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-gray-600">{patient.mobile}</td>
                      <td className="px-8 py-5 text-gray-900 font-medium">{patient.totalVisits}</td>
                      <td className="px-8 py-5 text-gray-500 text-sm">
                        {new Date(patient.lastVisit).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="text-teal-600 hover:underline text-sm font-medium">View History</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAppointmentModal = () => {
    if (!selectedAppointment) return null;
    const apt = selectedAppointment;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Appointment Details</h3>
              <p className="text-sm text-gray-500 mt-1">ID: #{apt.appointment_id}</p>
            </div>
            <button
              onClick={() => setSelectedAppointment(null)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-8">
            {/* Patient Info */}
            <section>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Patient Information</h4>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-16 w-16 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-2xl">
                  {apt.patient?.full_name?.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{apt.patient?.full_name}</h3>
                  <p className="text-gray-500">{apt.patient?.mobile} • {apt.patient?.email || 'No email'}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 mb-1">Gender</p>
                  <p className="font-semibold text-gray-900">{apt.patient?.gender || 'N/A'}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 mb-1">Age</p>
                  <p className="font-semibold text-gray-900">
                    {apt.patient?.date_of_birth
                      ? `${new Date().getFullYear() - new Date(apt.patient.date_of_birth).getFullYear()} years`
                      : 'N/A'
                    }
                  </p>
                </div>
              </div>
            </section>

            {/* Clinical Data (Prescription) - Placeholder logic as schema relations might vary */}
            <section>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Clinical Details</h4>
              {/* We check if there's any linked prescription data available in the 'patient' object if fetched */}
              {/* For now, displaying general appointment scheduling info as clinical context */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="grid grid-cols-2 gap-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Scheduled Date</p>
                    <p className="font-medium text-gray-900">{new Date(apt.appointment_date).toDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Slot Time</p>
                    <p className="font-medium text-gray-900">{apt.slot_time}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Status</p>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1
                                            ${apt.status === "CONFIRMED" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {apt.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Assigned Machine</p>
                    <p className="font-medium text-gray-900">
                      {apt.chair ? `Chair ${apt.chair.chair_number}` : 'Not Assigned'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Documents section removed */}
          </div>

          <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
            <button
              onClick={() => setSelectedAppointment(null)}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-white transition-all shadow-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAppointmentsTable = (data) => (
    <div className="overflow-x-auto">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mb-4"></div>
          Loading appointments...
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="text-gray-300" size={32} />
          </div>
          <h4 className="text-gray-900 font-medium">No appointments yet</h4>
          <p className="text-gray-500 text-sm mt-1">New bookings will appear here.</p>
        </div>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase font-semibold tracking-wider">
            <tr>
              <th className="px-8 py-4">Patient Details</th>
              <th className="px-8 py-4">Schedule</th>
              <th className="px-8 py-4">Assignment</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((apt) => (
              <tr key={apt.appointment_id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
                      {apt.patient?.full_name?.charAt(0) || 'P'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{apt.patient?.full_name}</p>
                      <p className="text-xs text-gray-500">{apt.patient?.mobile}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">{new Date(apt.appointment_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <Clock size={12} /> {apt.slot_time}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                    Chair {apt.chair?.chair_number}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                                    ${apt.status === "CONFIRMED"
                      ? "bg-green-50 text-green-700 border border-green-100"
                      : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${apt.status === "CONFIRMED" ? "bg-green-500" : "bg-yellow-500"}`}></span>
                    {apt.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button
                    onClick={() => setSelectedAppointment(apt)}
                    className="text-gray-400 hover:text-teal-600 transition-colors"
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r border-gray-200 hidden md:flex flex-col z-10 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            D
          </div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">DialyFlow</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Main Menu</p>
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition-all ${activeTab === "overview"
              ? "bg-teal-50 text-teal-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
          >
            <LayoutDashboard size={20} /> <span>Overview</span>
          </button>
          <button
            onClick={() => setActiveTab("appointments")}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition-all ${activeTab === "appointments"
              ? "bg-teal-50 text-teal-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
          >
            <Calendar size={20} /> <span>Appointments</span>
          </button>
          <button
            onClick={() => setActiveTab("patients")}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition-all ${activeTab === "patients"
              ? "bg-teal-50 text-teal-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
          >
            <Users size={20} /> <span>Patients</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all w-full px-4 py-3 rounded-xl font-medium"
          >
            <LogOut size={20} /> <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-5 flex justify-between items-center sticky top-0 z-20">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "appointments" && "Appointments Manager"}
              {activeTab === "patients" && "Patient Records"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {activeTab === "overview" && "Manage your centre's performance and bookings"}
              {activeTab === "appointments" && "View and manage all upcoming dialysis sessions"}
              {activeTab === "patients" && "Directory of all patients registered with your centre"}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">{adminName}</p>
              <p className="text-xs text-gray-500">{centreName}</p>
            </div>
            <div className="h-10 w-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold border border-teal-200">
              {adminName.charAt(0)}
            </div>
          </div>
        </header>

        {activeTab === "overview" && renderOverview()}
        {activeTab === "appointments" && renderAppointments()}
        {activeTab === "patients" && renderPatients()}

        {/* Modals */}
        {renderAppointmentModal()}
      </main>
    </div>
  );
}
