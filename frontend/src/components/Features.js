import { ShieldCheckIcon, DocumentCheckIcon, ClockIcon } from "@heroicons/react/24/outline";

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-center text-3xl font-bold">Key Features</h2>
      <p className="text-center text-textSub mt-2">
        Everything you need to manage your dialysis treatments with confidence
      </p>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {[
          {
            title: "Verified Centres",
            desc: "All partner centres meet quality & safety norms.",
            icon: <ShieldCheckIcon className="w-6 h-6 text-white" />,
          },
          {
            title: "Secure Medical Reports",
            desc: "Upload Hep-B/C/HIV & RFT securely.",
            icon: <DocumentCheckIcon className="w-6 h-6 text-white" />,
          },
          {
            title: "Real-Time Availability",
            desc: "View shifts & chair capacity instantly.",
            icon: <ClockIcon className="w-6 h-6 text-white" />,
          },
        ].map((item) => (
          <div key={item.title} className="border border-borderSoft rounded-xl p-6 hover:shadow-lg transition-shadow bg-white">
            <div className="w-12 h-12 bg-teal-600 rounded-lg mb-4 flex items-center justify-center shadow-sm">
              {item.icon}
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
            <p className="text-gray-600 mt-2 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto mt-14 px-6">
        <div className="bg-gradient-to-r from-brand to-brandDark text-white rounded-xl p-8">
          <h3 className="font-semibold text-lg">Track Dialysis History</h3>
          <p className="mt-2 text-sm">
            Keep complete records of all your treatments, access reports anytime,
            and share with healthcare providers seamlessly.
          </p>
        </div>
      </div>
    </section>
  );
}
