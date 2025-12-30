import api from "../../api/api";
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
            {[
              "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
              "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
              "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
              "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
              "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
              "Uttar Pradesh", "Uttarakhand", "West Bengal",
              "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
              "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
            ].map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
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

      {/* Upload box for Verification Document */}
      <div className="border border-dashed rounded-lg p-6 text-center mt-6 hover:bg-gray-50 transition-colors">
        {data.verificationDoc ? (
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-medium text-teal-600 truncate max-w-xs">
              {data.verificationDoc.split('/').pop()}
            </p>
            <p className="text-xs text-green-600 font-medium">✓ Document Attached</p>
            <button
              onClick={() => setData({ ...data, verificationDoc: "" })}
              className="text-xs text-red-500 hover:text-red-700 underline mt-1"
            >
              Remove
            </button>
          </div>
        ) : (
          <label className="cursor-pointer block">
            <input
              type="file"
              accept=".pdf,.jpg,.png,.jpeg"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (file) {
                  try {
                    const formData = new FormData();
                    formData.append("file", file);

                    // Show a temp loading state if detailed UI was present, for now just await
                    const res = await api.post("/upload", formData, {
                      headers: { "Content-Type": "multipart/form-data" },
                    });

                    setData({ ...data, verificationDoc: res.data.url });
                  } catch (err) {
                    console.error("Upload failed", err);
                    alert("Failed to upload document. Please try again.");
                  }
                }
              }}
            />
            <p className="text-sm text-gray-500 font-medium mb-1">
              Click to upload Verification Document
            </p>
            <p className="text-xs text-gray-400">
              Upload centre registration proof (pdf, jpg, png)
            </p>
          </label>
        )}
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
