export default function MachinesAndChairs({ data, setData, onNext, onBack }) {
  return (
    <>
      {/* Machines Section */}
      <h2 className="text-xl font-semibold mb-4">Dialysis Machines</h2>

      <div className="border rounded-lg p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Machine 1</h3>
          <button className="border border-teal-500 text-teal-600 px-4 py-1 rounded-md text-sm">
            + Add Machine
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Brand</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              placeholder="e.g. Fresenius"
              value={data.machineBrand || ""}
              onChange={(e) => setData({ ...data, machineBrand: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Model</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              placeholder="Model number"
              value={data.machineModel || ""}
              onChange={(e) => setData({ ...data, machineModel: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Serial Number</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              placeholder="Serial number"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Purchase Year</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              placeholder="2020"
            />
          </div>
        </div>
      </div>

      {/* Chairs & Shifts Section */}
      <h2 className="text-xl font-semibold mb-4">Chairs & Shift Timings</h2>

      <div className="border rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Shift 1</h3>
          <button className="border border-teal-500 text-teal-600 px-4 py-1 rounded-md text-sm">
            + Add Shift
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Shift Name</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              defaultValue="Morning"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Total Chairs</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              placeholder="Number of chairs"
              value={data.totalChairs || ""}
              onChange={(e) => setData({ ...data, totalChairs: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Start Time</label>
            <input
              type="time"
              className="w-full border rounded-md px-3 py-2 mt-1"
              defaultValue="08:00"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">End Time</label>
            <input
              type="time"
              className="w-full border rounded-md px-3 py-2 mt-1"
              defaultValue="12:00"
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="text-teal-600 text-sm">
          Back
        </button>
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
