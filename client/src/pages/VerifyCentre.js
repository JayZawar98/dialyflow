import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, CheckCircle, XCircle, ChevronLeft, Shield, ShieldCheck, AlertCircle, Edit2, Save, X, Clock, Activity, FileText } from 'lucide-react';
import api from '../api/api';

export default function VerifyCentre() {
    const { centreId } = useParams();
    const navigate = useNavigate();
    const [centre, setCentre] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    // Edit Mode State
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    useEffect(() => {
        fetchCentreDetails();
    }, [centreId]);

    const fetchCentreDetails = async () => {
        try {
            const token = localStorage.getItem('token');
            const endpoint = `/admin/centre/${centreId}`;
            const response = await api.get(endpoint, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCentre(response.data);
            setFormData(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch details');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async () => {
        if (!window.confirm("Are you sure you want to verify and activate this centre?")) return;
        setProcessing(true);
        try {
            const token = localStorage.getItem('token');
            await api.post(`/admin/verify-centre/${centreId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Centre verified successfully!");
            navigate('/admin-dashboard');
        } catch (err) {
            alert(err.response?.data?.message || "Verification failed");
        } finally {
            setProcessing(false);
        }
    };

    const handleReject = async () => {
        if (!window.confirm("WARNING: This will REJECT the application and DELETE all submitted data. This action cannot be undone. Proceed?")) return;
        setProcessing(true);
        try {
            const token = localStorage.getItem('token');
            await api.post(`/admin/reject-centre/${centreId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Application rejected and data removed.");
            navigate('/admin-dashboard');
        } catch (err) {
            alert(err.response?.data?.message || "Rejection failed");
        } finally {
            setProcessing(false);
        }
    };

    const handleSaveChanges = async () => {
        setProcessing(true);
        try {
            const token = localStorage.getItem('token');
            await api.put(`/admin/update-centre/${centreId}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCentre({ ...centre, ...formData });
            setIsEditing(false);
            alert("Centre details updated successfully!");
        } catch (err) {
            alert(err.response?.data?.message || "Update failed");
        } finally {
            setProcessing(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading application details...</div>;
    if (error) return <div className="p-8 text-center text-red-500 font-bold">{error}</div>;
    if (!centre) return <div className="p-8 text-center">Centre not found.</div>;

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">
            {/* Header */}
            <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <button onClick={() => navigate('/admin-dashboard')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition">
                    <ChevronLeft size={20} /> Back to Dashboard
                </button>
                <div className="flex gap-3">
                    <button
                        onClick={handleReject}
                        disabled={processing}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-bold transition shadow-sm disabled:opacity-50"
                    >
                        <XCircle size={18} /> Reject Application
                    </button>
                    <button
                        onClick={handleVerify}
                        disabled={processing || centre.is_active}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white shadow-lg transition disabled:opacity-50 
                            ${centre.is_active ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 active:scale-95'}`}
                    >
                        <CheckCircle size={18} /> {centre.is_active ? "Verified & Active" : "Verify & Activate"}
                    </button>
                </div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Basic Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative">
                        <div className="absolute top-4 right-4">
                            {isEditing ? (
                                <div className="flex gap-2">
                                    <button onClick={() => setIsEditing(false)} className="p-2 text-slate-400 hover:text-red-500 bg-slate-50 rounded-lg"><X size={16} /></button>
                                    <button onClick={handleSaveChanges} className="p-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 rounded-lg"><Save size={16} /></button>
                                </div>
                            ) : (
                                <button onClick={() => setIsEditing(true)} className="p-2 text-indigo-400 hover:text-indigo-600 bg-indigo-50 rounded-lg transition">
                                    <Edit2 size={16} />
                                </button>
                            )}
                        </div>

                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
                            <Building2 size={32} />
                        </div>

                        {isEditing ? (
                            <div className="space-y-3">
                                <input name="name" value={formData.name} onChange={handleInputChange} className="w-full p-2 border rounded text-lg font-bold" placeholder="Centre Name" />
                                <input name="city" value={formData.city} onChange={handleInputChange} className="w-full p-2 border rounded text-sm" placeholder="City" />
                                <input name="state" value={formData.state} onChange={handleInputChange} className="w-full p-2 border rounded text-sm" placeholder="State" />
                            </div>
                        ) : (
                            <>
                                <h1 className="text-2xl font-bold text-slate-800">{centre.name}</h1>
                                <p className="text-slate-500 font-medium">{centre.city}, {centre.state}</p>
                            </>
                        )}

                        <div className="mt-6 space-y-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-slate-400 mt-1 flex-shrink-0" size={18} />
                                {isEditing ? (
                                    <textarea name="address" value={formData.address} onChange={handleInputChange} className="w-full p-2 border rounded text-sm text-slate-600" />
                                ) : (
                                    <p className="text-sm text-slate-600 leading-relaxed">{centre.address} {centre.zip_code}</p>
                                )}
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="text-slate-400 flex-shrink-0" size={18} />
                                {isEditing ? (
                                    <input name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full p-2 border rounded text-sm text-slate-600" />
                                ) : (
                                    <p className="text-sm text-slate-600 font-medium">{centre.mobile}</p>
                                )}
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="text-slate-400 flex-shrink-0" size={18} />
                                <p className="text-sm text-slate-600">{centre.email}</p>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <div className="flex items-center gap-3 mb-2">
                                <Shield className="text-emerald-500" size={18} />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Compliance</span>
                            </div>
                            <p className="text-sm text-slate-800"><span className="font-semibold">Reg No:</span> {centre.medical_reg_no || "N/A"}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Facility Highlights</h3>
                        <div className="space-y-3">
                            {centre.centre_facilities?.[0] ? (
                                <>
                                    <div className="flex justify-between py-2 border-b border-gray-50">
                                        <span className="text-gray-500">Total Chairs</span>
                                        <span className="font-medium text-gray-900">{centre.centre_facilities[0].total_chairs}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-50">
                                        <span className="text-gray-500">ICU Available</span>
                                        <span className="font-medium text-gray-900">{centre.centre_facilities[0].icu_dialysis ? "Yes" : "No"}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-50">
                                        <span className="text-gray-500">Isolation Room</span>
                                        <span className="font-medium text-gray-900">{centre.centre_facilities[0].isolation_room ? "Yes" : "No"}</span>
                                    </div>
                                </>
                            ) : <p className="text-gray-400 italic">No facility details</p>}
                        </div>
                    </div>
                </div>

                {/* Detailed Sections Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 gap-6">

                    {/* Facilities & Machines */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Building2 className="text-indigo-600" size={20} /> Infrastructure & Amenities
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Facilities</h4>
                                <div className="flex flex-wrap gap-2">
                                    {centre.centre_facilities?.[0] ? (
                                        <>
                                            {centre.centre_facilities[0].parking_available && <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">Parking</span>}
                                            {centre.centre_facilities[0].wheelchair_accessible && <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">Wheelchair Access</span>}
                                            {centre.centre_facilities[0].food_available && <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">Food</span>}
                                            {centre.centre_facilities[0].wifi_available && <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">WiFi</span>}
                                            {centre.centre_facilities[0].tv_available && <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">TV</span>}
                                            {/* Fallback if no specific amenities are true but record exists */}
                                            {(!centre.centre_facilities[0].parking_available && !centre.centre_facilities[0].wheelchair_accessible) && <span className="text-sm text-gray-400 italic">No specific amenities listed</span>}
                                        </>
                                    ) : <span className="text-sm text-gray-400 italic">No info</span>}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Equipment</h4>
                                {centre.centre_machines?.[0] ? (
                                    <div className="text-sm text-gray-700 space-y-1">
                                        <p><span className="font-medium">Brand:</span> {centre.centre_machines[0].machine_brand}</p>
                                        <p><span className="font-medium">Model:</span> {centre.centre_machines[0].model}</p>
                                        <p><span className="font-medium">Total Machines:</span> {centre.centre_machines[0].machine_count}</p>
                                    </div>
                                ) : <span className="text-sm text-gray-400 italic">No machine info</span>}
                            </div>
                        </div>
                    </div>

                    {/* Services & Pricing */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Activity className="text-teal-600" size={20} /> Services & Pricing
                        </h3>
                        <div className="flex items-start gap-3 mb-6">
                            <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-gray-900">Verification Document</p>
                                {centre.medical_requirements?.[0]?.heparin_protocol ? (
                                    <a
                                        href={centre.medical_requirements[0].heparin_protocol}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-teal-600 hover:underline flex items-center gap-1 mt-1"
                                    >
                                        View Uploaded Document <span className="text-xs">↗</span>
                                    </a>
                                ) : (
                                    <p className="text-sm text-gray-500 italic">No document uploaded</p>
                                )}
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Service Name</th>
                                        <th className="px-4 py-3">Duration</th>
                                        <th className="px-4 py-3 text-right">Price (INR)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {centre.centre_services?.length > 0 ? (
                                        centre.centre_services.map(s => (
                                            <tr key={s.service_id}>
                                                <td className="px-4 py-3 font-medium text-gray-800">{s.service_name}</td>
                                                <td className="px-4 py-3 text-gray-600">{s.duration_mins} mins</td>
                                                <td className="px-4 py-3 text-right font-bold text-gray-900">
                                                    ₹{s.service_pricing?.[0]?.amount || "N/A"}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="3" className="px-4 py-3 text-gray-400 italic">No services listed</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Insurance & Hours */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <ShieldCheck className="text-blue-600" size={20} /> Insurance Accepted
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {centre.insurance_supported?.length > 0 ? (
                                    centre.insurance_supported.map(i => (
                                        <span key={i.insurance_id} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                                            {i.insurance_name}
                                        </span>
                                    ))
                                ) : <p className="text-sm text-gray-500">No insurance listed</p>}
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Clock className="text-orange-500" size={20} /> Operating Hours
                            </h3>
                            <div className="space-y-2">
                                {centre.centre_operating_hours?.length > 0 ? (
                                    centre.centre_operating_hours.map(h => (
                                        <div key={h.hour_id} className="flex justify-between text-sm">
                                            <span className="font-medium text-gray-700 capitalize">{h.shift_name}</span>
                                            <span className="text-gray-500">
                                                {new Date(h.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                {new Date(h.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    ))
                                ) : <p className="text-sm text-gray-500">No hours configured</p>}
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
