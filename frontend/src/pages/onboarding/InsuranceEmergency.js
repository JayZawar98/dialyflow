import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import Stepper from "../../components/Stepper";
import Footer from "../../components/Footer";

export default function InsuranceEmergency() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    emergencyName: "",
    emergencyRelation: "",
    emergencyContact: "",
    provider: "",
    policyNumber: "",
    tpa: "",
    scheme: "Cashless",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFinish = async () => {
    const patientId = localStorage.getItem("patientId");
    if (!patientId) {
      setError("Patient ID not found.");
      return;
    }

    if (!formData.emergencyName || !formData.emergencyContact) {
      setError("Emergency contact name and number are required.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const payload = {
        patientId: parseInt(patientId),
        insurance: {
          provider: formData.provider,
          policyNumber: formData.policyNumber,
          tpa: formData.tpa,
          scheme: formData.scheme
        },
        emergency: {
          name: formData.emergencyName,
          relationship: formData.emergencyRelation,
          mobile: formData.emergencyContact
        }
      };

      await api.post("/patient/insurance-emergency", payload);
      navigate("/dashboard");
    } catch (err) {
      setError("Failed to save details. " + (err.response?.data?.error || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto py-10 px-4">
          <Stepper step={3} />

          <div className="bg-white rounded-2xl shadow p-8 mt-8">
            <h2 className="text-lg font-semibold text-gray-900">Step 4 of 4</h2>
            <p className="text-gray-500 mt-1">Insurance & Emergency</p>

            {error && (
              <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
                {error}
              </div>
            )}

            {/* Emergency Contact */}
            <div className="mt-8">
              <h3 className="font-medium text-gray-900 mb-4">
                Emergency Contact
              </h3>

              <div className="space-y-4">
                <input
                  name="emergencyName"
                  type="text"
                  placeholder="Enter emergency contact name"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.emergencyName}
                  onChange={handleChange}
                />

                <input
                  name="emergencyRelation"
                  type="text"
                  placeholder="e.g., Spouse, Parent, Sibling"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.emergencyRelation}
                  onChange={handleChange}
                />

                <input
                  name="emergencyContact"
                  type="tel"
                  maxLength={10}
                  placeholder="Enter contact number"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 border-t" />

            {/* Insurance */}
            <div>
              <h3 className="font-medium text-gray-900 mb-4">
                Insurance Details (Optional)
              </h3>

              <div className="space-y-4">
                <input
                  name="provider"
                  type="text"
                  placeholder="Insurance Provider (e.g., LIC, Star Health)"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.provider}
                  onChange={handleChange}
                />

                <input
                  name="policyNumber"
                  type="text"
                  placeholder="Enter policy number"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.policyNumber}
                  onChange={handleChange}
                />

                <input
                  name="tpa"
                  type="text"
                  placeholder="Third Party Administrator"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.tpa}
                  onChange={handleChange}
                />

                <select
                  name="scheme"
                  className="w-full bg-gray-100 border rounded-lg px-4 py-3 focus:outline-none"
                  value={formData.scheme}
                  onChange={handleChange}
                >
                  <option value="Cashless">Cashless</option>
                  <option value="Reimbursement">Reimbursement</option>
                </select>

                {/* Upload */}
                <label className="flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 cursor-pointer bg-white">
                  <input type="file" className="hidden" />
                  <span className="text-gray-700">⬆ Upload Card</span>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-10">
              <button
                onClick={() => navigate("/onboarding/reports")}
                className="px-6 py-2 border rounded-lg"
              >
                Back
              </button>

              <button
                onClick={handleFinish}
                disabled={loading}
                className="bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 disabled:opacity-50"
              >
                {loading ? "Finishing..." : "Finish Onboarding"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
