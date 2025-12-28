export default function Features() {
  return (
    <section className="py-20 bg-white">
      <h2 className="text-center text-3xl font-bold">Key Features</h2>
      <p className="text-center text-textSub mt-2">
        Everything you need to manage your dialysis treatments with confidence
      </p>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6 mt-12">
        {[
          ["Verified Centres", "All partner centres meet quality & safety norms."],
          ["Secure Medical Reports", "Upload Hep-B/C/HIV & RFT securely."],
          ["Real-Time Availability", "View shifts & chair capacity instantly."],
        ].map(([t, d]) => (
          <div key={t} className="border border-borderSoft rounded-xl p-6">
            <div className="w-10 h-10 bg-brand rounded-lg mb-4" />
            <h3 className="font-semibold">{t}</h3>
            <p className="text-textSub mt-2">{d}</p>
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
