import { BuildingOffice2Icon } from "@heroicons/react/24/outline";

export default function Partners() {
  const partners = [
    "Apollo Hospitals",
    "Fortis Healthcare",
    "Max Healthcare",
    "Manipal Hospitals",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#0F172A]">
          Trusted Partners
        </h2>
        <p className="mt-2 text-[#64748B]">
          Leading healthcare providers across India
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {partners.map((name) => (
          <div
            key={name}
            className="border border-[#E2E8F0] rounded-2xl py-14 flex flex-col items-center justify-center bg-white"
          >
            <div className="w-14 h-14 bg-[#F1F5F9] rounded-xl flex items-center justify-center mb-4">
              <BuildingOffice2Icon className="w-7 h-7 text-[#94A3B8]" />
            </div>
            <p className="text-[#334155] font-medium">{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
