export default function PricingInsurance({
  data,
  setData,
  onBack,
  onSubmit,
}) {
  const toggleProvider = (name) => {
    const list = data.providers || [];
    setData({
      ...data,
      providers: list.includes(name)
        ? list.filter((p) => p !== name)
        : [...list, name],
    });
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-6">
        Pricing & Insurance
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm text-gray-600">
            Base Price per Session (₹)
          </label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="2500"
            value={data.basePrice || ""}
            onChange={(e) =>
              setData({ ...data, basePrice: e.target.value })
            }
          />
          <p className="text-xs text-gray-400 mt-1">
            Standard price for one dialysis session
          </p>
        </div>

        <div>
          <label className="text-sm text-gray-600">
            Insurance Discount (%)
          </label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="20"
            value={data.discount || ""}
            onChange={(e) =>
              setData({ ...data, discount: e.target.value })
            }
          />
          <p className="text-xs text-gray-400 mt-1">
            Discount for insured patients
          </p>
        </div>

        <div>
          <label className="text-sm text-gray-600">
            Emergency Charge (₹)
          </label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="500"
            value={data.emergency || ""}
            onChange={(e) =>
              setData({ ...data, emergency: e.target.value })
            }
          />
          <p className="text-xs text-gray-400 mt-1">
            Additional charge for emergency sessions
          </p>
        </div>
      </div>

      {/* Insurance providers box */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium mb-3">
          Accepted Insurance Providers
        </h4>

        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            "CGHS (Central Government Health Scheme)",
            "Star Health Insurance",
            "ICICI Lombard",
            "ESI (Employee State Insurance)",
            "HDFC ERGO Health",
            "Max Bupa",
          ].map((p) => (
            <label key={p} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={(data.providers || []).includes(p)}
                onChange={() => toggleProvider(p)}
              />
              {p}
            </label>
          ))}
        </div>
      </div>

      {/* Upload box */}
      <div className="border border-dashed rounded-lg p-6 text-center mb-6">
        <p className="text-sm text-gray-500">
          Click to upload or drag and drop
        </p>
        <p className="text-xs text-gray-400">
          Upload insurance documents (pdf, jpg, png)
        </p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-teal-600 text-sm"
        >
          Back
        </button>

        <button
          onClick={onSubmit}
          className="bg-teal-500 text-white px-6 py-2 rounded-md"
        >
          Submit Registration
        </button>
      </div>
    </>
  );
}
