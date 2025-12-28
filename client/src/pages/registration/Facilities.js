export default function Facilities({ data, setData, onBack, onNext }) {
  const toggle = (name) => {
    setData({
      ...data,
      [name]: !data[name],
    });
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-2">
        Facilities & Amenities
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Select all facilities available at your centre
      </p>

      <div className="grid grid-cols-2 gap-y-3 gap-x-10">
        {[
          "Free WiFi",
          "Parking Available",
          "Cafeteria",
          "Air Conditioning",
          "TV / Entertainment",
          "Wheelchair Accessible",
        ].map((f) => (
          <label key={f} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={data[f] || false}
              onChange={() => toggle(f)}
            />
            {f}
          </label>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="text-teal-600">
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
