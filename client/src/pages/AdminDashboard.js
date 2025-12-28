import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Shield, Users, Building2, CalendarCheck2, Activity, LogOut, Search, ArrowUpRight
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
    const [centres, setCentres] = useState([]);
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
            const [statsRes, centresRes] = await Promise.all([
                api.get("/admin/stats"),
                api.get("/centre")
            ]);
            setStats(statsRes.data);
            setCentres(centresRes.data);
        } catch (err) {
            console.error("Failed to fetch admin data", err);
        } finally {
            setLoading(false);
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
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-600/20">
                        <Activity size={20} /> <span>Global Overview</span>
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
                    <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-2">
                        <Search size={18} className="text-slate-400 ml-2" />
                        <input type="text" placeholder="Search centres..." className="bg-transparent border-none outline-none text-sm w-48" />
                    </div>
                </header>

                {/* STATS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <StatCard title="Total Patients" value={stats.totalPatients} icon={<Users className="text-blue-500" />} />
                    <StatCard title="Active Centres" value={stats.totalCentres} icon={<Building2 className="text-indigo-500" />} />
                    <StatCard title="Global Bookings" value={stats.totalBookings} icon={<CalendarCheck2 className="text-emerald-500" />} />
                    <StatCard title="Pending Appls" value={stats.pendingOnboardings} icon={<Activity className="text-amber-500" />} />
                </div>

                {/* CENTRES TABLE */}
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-slate-800">Registered Medical Centres</h2>
                        <button className="text-indigo-600 font-medium text-sm flex items-center gap-1 hover:underline">
                            View All Centres <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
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
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {centre.city}, {centre.state}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${centre.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                                                }`}>
                                                {centre.is_active ? "Active" : "Archived"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">Review</button>
                                        </td>
                                    </tr>
                                ))}
                                {centres.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No centres registered in the system yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

function StatCard({ title, value, icon }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
            <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            </div>
        </div>
    );
}
