import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Shield, Users, Building2, CalendarCheck2, Activity, LogOut, Search, ArrowUpRight, LayoutDashboard
} from "lucide-react";
import api from "../api/api";

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalCentres: 0,
        totalMachines: 0,
        totalPatients: 0,
        totalBookings: 0,
        pendingOnboardings: 0
    });

    // View State: 'CENTRES' | 'PATIENTS' | 'BOOKINGS' | 'APPLICATIONS'
    const [activeView, setActiveView] = useState('CENTRES');

    // Data State
    const [centres, setCentres] = useState([]);
    const [patients, setPatients] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");

        if (!token || role !== "SUPER_ADMIN") {
            navigate("/admin-login");
            return;
        }

        fetchAdminData();
    }, [navigate]);

    const fetchAdminData = async () => {
        setLoading(true);
        try {
            // Always fetch stats
            const statsRes = await api.get("/admin/stats");
            setStats(statsRes.data);

            // Fetch initial centres 
            const centresRes = await api.get("/centre");
            setCentres(centresRes.data);

        } catch (err) {
            console.error("Failed to fetch admin data", err);
        } finally {
            setLoading(false);
        }
    };

    // Lazy load other data when clicking cards
    const handleViewChange = async (view) => {
        setActiveView(view);
        try {
            if (view === 'PATIENTS' && patients.length === 0) {
                const res = await api.get("/admin/patients");
                setPatients(res.data);
            } else if (view === 'BOOKINGS' && bookings.length === 0) {
                const res = await api.get("/admin/bookings");
                setBookings(res.data);
            } else if (view === 'APPLICATIONS' && applications.length === 0) {
                const res = await api.get("/admin/applications");
                setApplications(res.data);
            }
        } catch (err) {
            console.error("Failed to fetch view data", err);
        }
    };

    const handleVerifyCentre = async (id) => {
        if (!window.confirm("Are you sure you want to verify and activate this centre?")) return;
        try {
            await api.post(`/admin/verify-centre/${id}`);
            // Remove from applications and refresh stats/centres
            setApplications(prev => prev.filter(app => app.centre_id !== id));
            fetchAdminData(); // Refresh main stats
            alert("Centre verified successfully!");
        } catch (err) {
            alert("Verification failed: " + (err.response?.data?.error || err.message));
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="flex h-screen bg-slate-100">

            {/* SIDEBAR */}
            <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col shadow-xl">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-indigo-400">
                        <Shield className="h-6 w-6" />
                        Control Center
                    </h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => handleViewChange('CENTRES')}
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${activeView === 'CENTRES' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        <LayoutDashboard size={20} /> <span>Overview</span>
                    </button>
                    <button
                        onClick={() => handleViewChange('APPLICATIONS')}
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${activeView === 'APPLICATIONS' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        <Activity size={20} /> <span>Pending Requests</span>
                    </button>
                    <button
                        onClick={() => handleViewChange('PATIENTS')}
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${activeView === 'PATIENTS' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        <Users size={20} /> <span>Patients</span>
                    </button>
                    <button
                        onClick={() => handleViewChange('BOOKINGS')}
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${activeView === 'BOOKINGS' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        <CalendarCheck2 size={20} /> <span>Bookings</span>
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <button onClick={handleLogout} className="flex items-center gap-3 text-slate-400 hover:text-white transition w-full p-2">
                        <LogOut size={20} /> <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 overflow-y-auto p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Network Overview</h1>
                        <p className="text-slate-500">Real-time platform metrics and governance</p>
                    </div>
                </header>

                {/* STATS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <StatCard
                        title="Total Patients"
                        value={stats.totalPatients}
                        icon={<Users className="text-blue-500" />}
                        isActive={activeView === 'PATIENTS'}
                        onClick={() => handleViewChange('PATIENTS')}
                    />
                    <StatCard
                        title="Active Centres"
                        value={stats.totalCentres}
                        icon={<Building2 className="text-indigo-500" />}
                        isActive={activeView === 'CENTRES'}
                        onClick={() => handleViewChange('CENTRES')}
                    />
                    <StatCard
                        title="Global Bookings"
                        value={stats.totalBookings}
                        icon={<CalendarCheck2 className="text-emerald-500" />}
                        isActive={activeView === 'BOOKINGS'}
                        onClick={() => handleViewChange('BOOKINGS')}
                    />
                    <StatCard
                        title="Pending Appls"
                        value={stats.pendingOnboardings}
                        icon={<Activity className="text-amber-500" />}
                        isActive={activeView === 'APPLICATIONS'}
                        onClick={() => handleViewChange('APPLICATIONS')}
                    />
                </div>

                {/* DYNAMIC CONTENT TABLE */}
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[400px]">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h2 className="text-lg font-bold text-slate-800 capitalize">
                            {activeView === 'CENTRES' && "Registered Medical Centres"}
                            {activeView === 'PATIENTS' && "Patient Directory"}
                            {activeView === 'BOOKINGS' && "Recent Bookings"}
                            {activeView === 'APPLICATIONS' && "Centre Applications"}
                        </h2>
                        {activeView === 'CENTRES' && (
                            <button className="text-indigo-600 font-medium text-sm flex items-center gap-1 hover:underline">
                                View Full Report <ArrowUpRight size={14} />
                            </button>
                        )}
                    </div>

                    <div className="overflow-x-auto">
                        {/* 1. CENTRES TABLE */}
                        {activeView === 'CENTRES' && (
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Centre Name</th>
                                        <th className="px-6 py-4">Location</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {centres.map((centre) => (
                                        <tr key={centre.centre_id} className="hover:bg-slate-50 transition">
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-slate-800">{centre.name}</p>
                                                <p className="text-xs text-slate-500">{centre.email}</p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{centre.city}, {centre.state}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${centre.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                                                    {centre.is_active ? "Active" : "Archived"}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">Review</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {centres.length === 0 && <tr><td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No centres found.</td></tr>}
                                </tbody>
                            </table>
                        )}

                        {/* 2. PATIENTS TABLE */}
                        {activeView === 'PATIENTS' && (
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Full Name</th>
                                        <th className="px-6 py-4">Contact</th>
                                        <th className="px-6 py-4">Primary Condition</th>
                                        <th className="px-6 py-4">Registered Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {patients.map((p) => (
                                        <tr key={p.patient_id} className="hover:bg-slate-50 transition">
                                            <td className="px-6 py-4 font-semibold text-slate-800">{p.full_name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{p.mobile} <br /><span className="text-xs text-slate-400">{p.email}</span></td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{p.patient_medical_info?.[0]?.primary_condition || "N/A"}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500">{new Date(p.last_update_dt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                    {patients.length === 0 && <tr><td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No patients registered.</td></tr>}
                                </tbody>
                            </table>
                        )}

                        {/* 3. BOOKINGS TABLE */}
                        {activeView === 'BOOKINGS' && (
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Patient</th>
                                        <th className="px-6 py-4">Centre</th>
                                        <th className="px-6 py-4">Date/Time</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {bookings.map((b) => (
                                        <tr key={b.appointment_id} className="hover:bg-slate-50 transition">
                                            <td className="px-6 py-4 font-medium text-slate-800">{b.patient?.full_name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {b.chair?.centres?.name} <br />
                                                <span className="text-xs text-slate-400">{b.chair?.centres?.city}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {new Date(b.appointment_date).toLocaleDateString()} <br />
                                                <span className="text-xs text-slate-400">{b.slot_time}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest 
                                                    ${b.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                                                        b.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                                    {b.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {bookings.length === 0 && <tr><td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No recent bookings.</td></tr>}
                                </tbody>
                            </table>
                        )}

                        {/* 4. APPLICATIONS TABLE */}
                        {activeView === 'APPLICATIONS' && (
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Centre Details</th>
                                        <th className="px-6 py-4">Location</th>
                                        <th className="px-6 py-4">Facilities</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {applications.map((app) => (
                                        <tr key={app.centre_id} className="hover:bg-slate-50 transition bg-yellow-50/30">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-slate-800">{app.name}</p>
                                                <p className="text-xs text-slate-500">{app.email}</p>
                                                <p className="text-xs text-slate-500">Reg: {app.medical_reg_no}</p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{app.city}, {app.state}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {app.centre_facilities?.length > 0 ? (
                                                    <span>{app.centre_facilities[0].total_chairs} Chairs</span>
                                                ) : "No info"}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => navigate(`/admin/verify/${app.centre_id}`)}
                                                    className="bg-white border border-teal-600 text-teal-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-teal-50 shadow-sm transition-all active:scale-95 flex items-center gap-2 ml-auto"
                                                >
                                                    View Application <ArrowUpRight size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {applications.length === 0 && <tr><td colSpan="4" className="px-6 py-12 text-center text-emerald-600 italic">All caught up! No pending applications.</td></tr>}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

function StatCard({ title, value, icon, onClick, isActive }) {
    return (
        <div
            onClick={onClick}
            className={`cursor-pointer p-6 rounded-2xl shadow-sm border transition-all active:scale-95 hover:shadow-md flex items-center gap-4
                ${isActive ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-200' : 'bg-white border-slate-200'}
            `}
        >
            <div className={`p-3 rounded-xl ${isActive ? 'bg-white' : 'bg-slate-50'}`}>{icon}</div>
            <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            </div>
        </div>
    );
}
