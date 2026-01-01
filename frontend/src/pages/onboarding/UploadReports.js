import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import Stepper from "../../components/Stepper";
import Footer from "../../components/Footer";

function UploadBox({ label, onUpload, uploaded }) {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onUpload(label, `https://mock-storage.com/${file.name}`);
    }
  };

  return (
    <div className="border rounded-xl p-5">
      <p className="font-medium text-gray-900 mb-3">{label}</p>

      <label className="flex items-center justify-center gap-2 border rounded-lg py-3 cursor-pointer hover:border-teal-500 transition">
        <span className="text-gray-400 text-sm">
          {fileName ? fileName : `Upload ${label}`}
        </span>

        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {uploaded && (
        <p className="text-sm text-teal-600 mt-2">✔ Ready to save</p>
      )}
    </div>
  );
}

export default function UploadReports() {
  const navigate = useNavigate();
  const [reports, setReports] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = (type, url) => {
    setReports((prev) => ({
      ...prev,
      [type]: url,
    }));
  };

  const handleSave = async () => {
    const patientId = localStorage.getItem("patientId");
    if (!patientId) {
      setError("Patient ID not found.");
      return;
    }

    if (Object.keys(reports).length === 0) {
      setError("Please upload at least one report.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const reportArray = Object.entries(reports).map(([type, url]) => ({
        report_type: type,
        file_url: url,
      }));

      await api.post("/patient/reports", {
        patientId: parseInt(patientId),
        reports: reportArray,
      });
      navigate("/onboarding/insurance");
    } catch (err) {
      setError("Failed to save reports. " + (err.response?.data?.error || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen pt-20 pb-16">
        <Stepper step={2} />

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-10">
          <h2 className="text-lg font-semibold text-gray-900">Step 3 of 4</h2>
          <p className="text-gray-500 mb-8">Upload Reports</p>

          {error && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative text-sm">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <UploadBox
              label="Hep-B Report"
              onUpload={handleUpload}
              uploaded={!!reports["Hep-B Report"]}
            />
            <UploadBox
              label="Hep-C Report"
              onUpload={handleUpload}
              uploaded={!!reports["Hep-C Report"]}
            />
            <UploadBox
              label="HIV Report"
              onUpload={handleUpload}
              uploaded={!!reports["HIV Report"]}
            />
            <UploadBox
              label="RFT/CBC Report"
              onUpload={handleUpload}
              uploaded={!!reports["RFT/CBC Report"]}
            />
            <UploadBox
              label="Dialysis Summary"
              onUpload={handleUpload}
              uploaded={!!reports["Dialysis Summary"]}
            />
          </div>

          <div className="flex justify-between mt-10 pt-6 border-t">
            <button
              onClick={() => navigate("/onboarding/prescription")}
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
