export default function Stepper({ step }) {
  const steps = [
    "Medical Profile",
    "Dialysis Prescription",
    "Upload Reports",
    "Insurance & Emergency",
  ];

  return (
    <div className="flex justify-center gap-20 mb-10">
      {steps.map((label, index) => (
        <div key={index} className="text-center">
          <div
            className={`w-10 h-10 rounded-full mx-auto flex items-center justify-center
              ${step > index ? "bg-teal-500 text-white" : step === index ? "bg-teal-500 text-white" : "bg-gray-200"}
            `}
          >
            {step > index ? "✓" : index + 1}
          </div>
          <p className="text-sm mt-2">{label}</p>
        </div>
      ))}
    </div>
  );
}
