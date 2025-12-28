import {
  MagnifyingGlassIcon,
  ArrowUpTrayIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

export default function HowItWorks() {
  const steps = [
    {
      step: "Step 1",
      title: "Search Centres",
      desc: "Find verified dialysis centres near your location",
      icon: MagnifyingGlassIcon,
    },
    {
      step: "Step 2",
      title: "Upload Documents",
      desc: "Securely upload medical reports and prescriptions",
      icon: ArrowUpTrayIcon,
    },
    {
      step: "Step 3",
      title: "Choose Date & Shift",
      desc: "Select your preferred date and time slot",
      icon: CalendarDaysIcon,
    },
    {
      step: "Step 4",
      title: "Confirm & Pay",
      desc: "Review booking details and complete payment",
      icon: CheckCircleIcon,
    },
    {
      step: "Step 5",
      title: "Visit & Get Dialysis",
      desc: "Arrive at the centre and receive quality care",
      icon: HeartIcon,
    },
  ];

  return (
    <section className="bg-[#FAFBFC] py-24">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#0F172A]">
          How It Works
        </h2>
        <p className="mt-2 text-[#64748B]">
          Book your dialysis appointment in 5 simple steps
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-7xl mx-auto mt-20 px-6">
        {/* Horizontal line */}
        <div className="absolute top-[28px] left-0 right-0 h-[2px] bg-[#CBD5E1]" />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center relative">
                {/* Icon */}
                <div className="mx-auto w-14 h-14 rounded-full bg-brand flex items-center justify-center shadow-md">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Step label */}
                <p className="mt-4 text-sm text-[#64748B]">
                  {item.step}
                </p>

                {/* Title */}
                <h4 className="mt-2 font-semibold text-[#0F172A]">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="mt-1 text-sm text-[#64748B] max-w-[220px] mx-auto">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
