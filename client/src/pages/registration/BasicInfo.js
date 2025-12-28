export default function BasicInfo({ data, setData, onNext }) {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Basic Information</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-600">Centre Name</label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="Enter centre name"
            value={data.centreName || ""}
            onChange={(e) =>
              setData({ ...data, centreName: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">
            Registration Number
          </label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="Medical registration number"
            value={data.registrationNo || ""}
            onChange={(e) =>
              setData({ ...data, registrationNo: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Email Address</label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="centre@email.com"
            value={data.email || ""}
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Phone Number</label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="+91 98765 43210"
            value={data.phone || ""}
            onChange={(e) =>
              setData({ ...data, phone: e.target.value })
            }
          />
        </div>

        <div className="col-span-2">
          <label className="text-sm text-gray-600">
            Complete Address
          </label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="Street address"
            value={data.address || ""}
            onChange={(e) =>
              setData({ ...data, address: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">City</label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            value={data.city || ""}
            onChange={(e) =>
              setData({ ...data, city: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">State</label>
          <select
            className="w-full border rounded-md px-3 py-2 mt-1"
            value={data.state || ""}
            onChange={(e) =>
              setData({ ...data, state: e.target.value })
            }
          >
            <option value="">Select State</option>
            <option>Maharashtra</option>
            <option>Karnataka</option>
            <option>Tamil Nadu</option>
            <option>Delhi</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600">Pincode</label>
          <input
            className="w-full border rounded-md px-3 py-2 mt-1"
            placeholder="400001"
            value={data.pincode || ""}
            onChange={(e) =>
              setData({ ...data, pincode: e.target.value })
            }
          />
        </div>
      </div>

      {/* Upload box (same as screenshot) */}
      <div className="border border-dashed rounded-lg p-6 text-center mt-6">
        <p className="text-sm text-gray-500">
          Click to upload or drag and drop
        </p>
        <p className="text-xs text-gray-400">
          Upload centre photos (jpg, png)
        </p>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={onNext}
          className="bg-teal-500 text-white px-6 py-2 rounded-md"
        >
          Next
        </button>
      </div>
    </>
  );
}
