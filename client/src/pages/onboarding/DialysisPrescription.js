import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import Stepper from "../../components/Stepper";
import Footer from "../../components/Footer";

export default function DialysisPrescription() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    frequency: 3,
    duration: 4.0,
    bfr: "",
    dfr: "",
    dialyzerType: "High Flux",
    heparinDose: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" || name === "duration" ? parseFloat(value) : value,
    }));
  };

  const handleSave = async () => {
    const patientId = localStorage.getItem("patientId");
    if (!patientId) {
      setError("Patient ID not found. Please sign up again.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await api.post("/patient/prescription", {
        patientId: parseInt(patientId),
        ...formData,
      });
      navigate("/onboarding/reports");
    } catch (err) {
      setError("Failed to save prescription. " + (err.response?.data?.error || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-20 pb-16">
        <Stepper step={1} />

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-10">
          <h2 className="text-lg font-semibold text-gray-900">Step 2 of 4</h2>
          <p className="text-gray-500 mb-8">Dialysis Prescription</p>

          {error && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
              {error}
            </div>
          )}

          {/* Sessions per week */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Sessions per Week
            </label>
            <select
              name="frequency"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500"
              value={formData.frequency}
              onChange={handleChange}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>

          {/* Session Duration */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Session Duration (hours)
            </label>
            <input
              name="duration"
              type="number"
              step="0.5"
              placeholder="e.g., 4.0"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>

          {/* Prescribed BFR */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Prescribed BFR (ml/min)
            </label>
            <input
              name="bfr"
              type="number"
              placeholder="Blood Flow Rate"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.bfr}
              onChange={handleChange}
            />
          </div>

          {/* Prescribed DFR */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Prescribed DFR (ml/min)
            </label>
            <input
              name="dfr"
              type="number"
              placeholder="Dialysate Flow Rate"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.dfr}
              onChange={handleChange}
            />
          </div>

          {/* Dialyzer Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Dialyzer Type
            </label>
            <select
              name="dialyzerType"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500"
              value={formData.dialyzerType}
              onChange={handleChange}
            >
              <option value="Low Flux">Low Flux</option>
              <option value="High Flux">High Flux</option>
              <option value="High Efficiency">High Efficiency</option>
            </select>
          </div>

          {/* Heparin Dose */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Heparin Dose (units)
            </label>
            <input
              name="heparinDose"
              type="text"
              placeholder="Enter heparin dose"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.heparinDose}
              onChange={handleChange}
            />
          </div>

          {/* Notes */}
          <div className="mb-10">
            <label className="block text-sm font-medium mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              rows={3}
              placeholder="Any additional prescription notes"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:outline-none resize-none"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-between">
            <button
              onClick={() => navigate("/onboarding/medical")}
              className="px-6 py-3 rounded-xl border text-gray-600 hover:bg-gray-100"
            >
              Back
            </button>

            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-teal-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save & Continue"}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
