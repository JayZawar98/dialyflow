import { Link } from "react-router-dom";
import {
  UserGroupIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

export default function ForUsers() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        {/* ================= LEFT : FOR PATIENTS ================= */}
        <div id="patients" className="rounded-3xl border border-[#DCEEFF] bg-gradient-to-br from-[#F2FAFF] to-[#ECF9FF] p-10 flex flex-col scroll-mt-24">

          {/* Icon */}
          <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-6">
            <UserGroupIcon className="w-8 h-8 text-white" />
          </div>

          {/* Heading */}
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            For Patients
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-8 max-w-md">
            Manage dialysis easily. Book sessions, upload reports, track your
            health history.
          </p>

          {/* Buttons — SIDE BY SIDE */}
          <div className="mt-auto flex gap-4">
            <Link
              to="/patient-signup"
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-4 rounded-xl font-semibold text-center transition"
            >
              Find a Centre
            </Link>

            <Link
              to="/patient-login"
              className="flex-1 border border-teal-500 text-teal-600 py-4 rounded-xl font-semibold text-center hover:bg-teal-50 transition"
            >
              Patient Signup
            </Link>
          </div>
        </div>

        {/* ================= RIGHT : FOR CENTRES ================= */}
        <div id="centres" className="rounded-3xl border border-[#DFF5EA] bg-gradient-to-br from-[#F2FFF8] to-[#ECFFF5] p-10 flex flex-col scroll-mt-24">

          {/* Icon */}
          <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-6">
            <BuildingOffice2Icon className="w-8 h-8 text-white" />
          </div>

          {/* Heading */}
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            For Centres
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-8 max-w-md">
            Empower your dialysis unit. Manage bookings, approve patients, log
            vitals, and grow your services.
          </p>

          {/* Buttons — SIDE BY SIDE */}
          <div className="mt-auto flex gap-4">
            <Link
              to="/centre-signup"
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-4 rounded-xl font-semibold text-center transition"
            >
              Register Centre
            </Link>

            <Link
              to="/centre-login"
              className="flex-1 border border-teal-500 text-teal-600 py-4 rounded-xl font-semibold text-center hover:bg-teal-50 transition"
            >
              Centre Login
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
