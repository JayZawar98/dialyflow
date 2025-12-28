import { Link } from "react-router-dom";

export default function Hero({ onBookDialysis }) {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <span className="inline-flex items-center gap-2 bg-[#FFF3E0] text-[#F59E0B] px-4 py-1 rounded-full text-sm font-medium">
            ⭐ Trusted by 500+ Patients
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6 leading-tight">
            Book Reliable Dialysis <br /> Anywhere in India
          </h1>

          <p className="mt-4 text-gray-600 max-w-lg">
            Your trusted platform to find verified dialysis centres, upload your
            reports securely, and book appointments instantly.
          </p>

          <div className="flex gap-4 mt-8">
            <button
              onClick={onBookDialysis}
              className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700"
            >
              Book Dialysis
            </button>

            <Link
              to="/centre-signup"
              className="border-2 border-teal-600 text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50"
            >
              Register Centre
            </Link>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            Patients:{" "}
            <Link to="/patient-signup" className="text-teal-600">Signup</Link>{" "}
            |{" "}
            <Link to="/patient-login" className="text-teal-600">Login</Link>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1630128295920-627fb9aff5a4"
            alt="Dialysis"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
