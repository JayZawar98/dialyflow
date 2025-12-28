import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import Footer from "../../components/Footer";

export default function CentreOnboarding() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Step 1: Facilities
    const [facilities, setFacilities] = useState({
        totalChairs: 10,
        hepB: false,
        hepC: false,
        isolation: false,
        icu: false,
        parking: false,
        wheelchair: false,
        washroom: false,
        emergency: false,
    });

    // Step 2: Machines
    const [machines, setMachines] = useState([
        { brand: "Fresenius", model: "4008S", total: 5, active: 5 },
    ]);

    // Step 3: Hours
    const [hours, setHours] = useState([
        { day: "Monday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Tuesday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Wednesday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Thursday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Friday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Saturday", openTime: "06:00", closeTime: "22:00", active: true },
        { day: "Sunday", openTime: "08:00", closeTime: "20:00", active: false },
    ]);

    // Step 4: Services
    const [services, setServices] = useState([
        { name: "Hemodialysis", description: "Standard dialysis session", price: 2500 },
    ]);

    const handleFacilityChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFacilities((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : parseInt(value),
        }));
    };

    const handleSaveFacilities = async () => {
        const centreId = localStorage.getItem("centreId");
        setLoading(true);
        try {
            await api.post("/centre/facilities", { centreId: parseInt(centreId), ...facilities });
            setStep(1);
        } catch (err) {
            setError("Failed to save facilities.");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveMachines = async () => {
        const centreId = localStorage.getItem("centreId");
        setLoading(true);
        try {
            await api.post("/centre/machines", { centreId: parseInt(centreId), machines });
            setStep(2);
        } catch (err) {
            setError("Failed to save machines.");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveHours = async () => {
        const centreId = localStorage.getItem("centreId");
        setLoading(true);
        try {
            await api.post("/centre/hours", { centreId: parseInt(centreId), hours });
            setStep(3);
        } catch (err) {
            setError("Failed to save hours.");
        } finally {
            setLoading(false);
        }
    };

    const handleFinish = async () => {
        const centreId = localStorage.getItem("centreId");
        setLoading(true);
        try {
            await api.post("/centre/services", { centreId: parseInt(centreId), services });
            navigate("/centre-dashboard");
        } catch (err) {
            setError("Failed to save services.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="bg-gray-50 min-h-screen pt-20 pb-16">
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-10">
                    <h1 className="text-2xl font-bold mb-2">Centre Onboarding</h1>
                    <p className="text-gray-500 mb-8">Setup your centre profile to start receiving bookings</p>

                    {error && <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">{error}</div>}

                    {step === 0 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Step 1: Facilities & Amenities</h2>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Total Dialysis Chairs</label>
                                    <input
                                        name="totalChairs"
                                        type="number"
                                        className="w-full border rounded-xl p-3"
                                        value={facilities.totalChairs}
                                        onChange={handleFacilityChange}
                                    />
                                </div>
                                <div className="space-y-3 pt-6">
                                    {Object.entries(facilities).map(([key, value]) => (
                                        key !== "totalChairs" && (
                                            <label key={key} className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    name={key}
                                                    checked={value}
                                                    onChange={handleFacilityChange}
                                                />
                                                <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                            </label>
                                        )
                                    ))}
                                </div>
                            </div>
                            <button
                                onClick={handleSaveFacilities}
                                disabled={loading}
                                className="mt-10 bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold w-full"
                            >
                                {loading ? "Saving..." : "Save & Continue"}
                            </button>
                        </div>
                    )}

                    {step === 1 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Step 2: Dialysis Machines</h2>
                            {machines.map((m, idx) => (
                                <div key={idx} className="grid grid-cols-4 gap-4 mb-4">
                                    <input placeholder="Brand" className="border p-2 rounded" value={m.brand} onChange={(e) => {
                                        const newM = [...machines];
                                        newM[idx].brand = e.target.value;
                                        setMachines(newM);
                                    }} />
                                    <input placeholder="Model" className="border p-2 rounded" value={m.model} onChange={(e) => {
                                        const newM = [...machines];
                                        newM[idx].model = e.target.value;
                                        setMachines(newM);
                                    }} />
                                    <input type="number" placeholder="Total" className="border p-2 rounded" value={m.total} onChange={(e) => {
                                        const newM = [...machines];
                                        newM[idx].total = parseInt(e.target.value);
                                        setMachines(newM);
                                    }} />
                                    <input type="number" placeholder="Active" className="border p-2 rounded" value={m.active} onChange={(e) => {
                                        const newM = [...machines];
                                        newM[idx].active = parseInt(e.target.value);
                                        setMachines(newM);
                                    }} />
                                </div>
                            ))}
                            <button className="text-teal-600 font-medium mb-6" onClick={() => setMachines([...machines, { brand: "", model: "", total: 1, active: 1 }])}>+ Add Machine Type</button>
                            <button
                                onClick={handleSaveMachines}
                                className="bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold w-full"
                            >
                                Save & Continue
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Step 3: Operating Hours</h2>
                            <div className="space-y-3">
                                {hours.map((h, idx) => (
                                    <div key={idx} className="flex items-center gap-4 border-b pb-3">
                                        <span className="w-24 font-medium">{h.day}</span>
                                        <input type="time" className="border p-2 rounded" value={h.openTime} onChange={(e) => {
                                            const newH = [...hours];
                                            newH[idx].openTime = e.target.value;
                                            setHours(newH);
                                        }} />
                                        <span>to</span>
                                        <input type="time" className="border p-2 rounded" value={h.closeTime} onChange={(e) => {
                                            const newH = [...hours];
                                            newH[idx].closeTime = e.target.value;
                                            setHours(newH);
                                        }} />
                                        <input type="checkbox" checked={h.active} onChange={(e) => {
                                            const newH = [...hours];
                                            newH[idx].active = e.target.checked;
                                            setHours(newH);
                                        }} />
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={handleSaveHours}
                                className="mt-10 bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold w-full"
                            >
                                Save & Continue
                            </button>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-6">Step 4: Services & Pricing</h2>
                            {services.map((s, idx) => (
                                <div key={idx} className="grid grid-cols-3 gap-4 mb-4">
                                    <input placeholder="Service Name" className="border p-2 rounded" value={s.name} onChange={(e) => {
                                        const newS = [...services];
                                        newS[idx].name = e.target.value;
                                        setServices(newS);
                                    }} />
                                    <input placeholder="Price (INR)" type="number" className="border p-2 rounded" value={s.price} onChange={(e) => {
                                        const newS = [...services];
                                        newS[idx].price = parseInt(e.target.value);
                                        setServices(newS);
                                    }} />
                                    <button className="text-red-500" onClick={() => setServices(services.filter((_, i) => i !== idx))}>Remove</button>
                                </div>
                            ))}
                            <button className="text-teal-600 font-medium mb-6" onClick={() => setServices([...services, { name: "", description: "", price: 2000 }])}>+ Add Service</button>
                            <button
                                onClick={handleFinish}
                                className="bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold w-full"
                            >
                                Complete Onboarding
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
