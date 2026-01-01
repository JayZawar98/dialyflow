export default function CentreRegistrationStepper({ step }) {
    const steps = [
        "Basic Info",
        "Facilities",
        "Machines & Chairs",
        "Pricing & Insurance",
    ];

    return (
        <div className="w-full mb-10">
            <div className="relative flex justify-between items-center">
                {/* Background line */}
                <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-gray-200 -translate-y-1/2" />

                {steps.map((label, index) => {
                    const current = index + 1;
                    const active = current <= step;

                    return (
                        <div
                            key={label}
                            className="relative z-10 flex flex-col items-center w-1/4"
                        >
                            <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                  ${active ? "bg-teal-500 text-white shadow-lg shadow-teal-200" : "bg-gray-200 text-gray-500"}
                `}
                            >
                                {current < step ? "✓" : current}
                            </div>
                            <span className={`mt-2 text-xs text-center font-medium transition-colors duration-300 ${active ? "text-teal-600" : "text-gray-400"}`}>
                                {label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
