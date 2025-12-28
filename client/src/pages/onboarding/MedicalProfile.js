import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import Stepper from "../../components/Stepper";
import Footer from "../../components/Footer";

export default function MedicalProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    primaryCondition: "Chronic Kidney Disease",
    dialysisType: "Hemodialysis",
    accessType: "AV Fistula",
    dryWeight: "",
    comorbidities: [],
    treatingNephrologist: "",
    nephrologistContact: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        comorbidities: checked
          ? [...prev.comorbidities, value]
          : prev.comorbidities.filter((c) => c !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "number" ? parseFloat(value) : value,
      }));
    }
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
      await api.post("/patient/medical-profile", {
        patientId: parseInt(patientId),
        ...formData,
        comorbidities: formData.comorbidities.join(", "),
      });
      navigate("/onboarding/prescription");
    } catch (err) {
      setError("Failed to save medical profile. " + (err.response?.data?.error || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-20 pb-16">
        <Stepper step={0} />

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-10">
          <h2 className="text-lg font-semibold text-gray-900">Step 1 of 4</h2>
          <p className="text-gray-500 mb-8">Medical Profile</p>

          {error && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
              {error}
            </div>
          )}

          {/* Primary Condition */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Primary Condition <span className="text-red-500">*</span>
            </label>
            <select
              name="primaryCondition"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500"
              value={formData.primaryCondition}
              onChange={handleChange}
            >
              <option value="Chronic Kidney Disease">Chronic Kidney Disease</option>
              <option value="End-Stage Renal Disease">End-Stage Renal Disease</option>
              <option value="Thalassemia">Thalassemia</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Dialysis Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Dialysis Type <span className="text-red-500">*</span>
            </label>
            <select
              name="dialysisType"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500"
              value={formData.dialysisType}
              onChange={handleChange}
            >
              <option value="Hemodialysis">Hemodialysis</option>
              <option value="Peritoneal Dialysis">Peritoneal Dialysis</option>
              <option value="Both">Both</option>
            </select>
          </div>

          {/* Access Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Access Type <span className="text-red-500">*</span>
            </label>
            <select
              name="accessType"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500"
              value={formData.accessType}
              onChange={handleChange}
            >
              <option value="AV Fistula">AV Fistula</option>
              <option value="AV Graft">AV Graft</option>
              <option value="Central Venous Catheter">Central Venous Catheter</option>
              <option value="Peritoneal Catheter">Peritoneal Catheter</option>
            </select>
          </div>

          {/* Dry Weight */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Dry Weight (kg)
            </label>
            <input
              name="dryWeight"
              type="number"
              placeholder="Enter dry weight"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.dryWeight}
              onChange={handleChange}
            />
          </div>

          {/* Co-morbidities */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">
              Co-morbidities
            </label>
            <div className="space-y-3 text-sm text-gray-700">
              {["Diabetes", "Hypertension", "Heart Disease", "Hepatitis"].map(
                (item) => (
                  <label key={item} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      value={item}
                      className="w-4 h-4 text-teal-600"
                      checked={formData.comorbidities.includes(item)}
                      onChange={handleChange}
                    />
                    {item}
                  </label>
                )
              )}
            </div>
          </div>

          {/* Doctor Name */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Treating Doctor Name
            </label>
            <input
              name="treatingNephrologist"
              type="text"
              placeholder="Enter doctor's name"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.treatingNephrologist}
              onChange={handleChange}
            />
          </div>

          {/* Doctor Contact */}
          <div className="mb-10">
            <label className="block text-sm font-medium mb-2">
              Doctor Contact
            </label>
            <input
              name="nephrologistContact"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="Enter 10 digit mobile number"
              className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={formData.nephrologistContact}
              onChange={handleChange}
            />
          </div>

          {/* Action */}
          <div className="flex justify-end">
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
