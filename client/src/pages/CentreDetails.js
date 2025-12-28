import { useNavigate, useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  MapPinIcon,
  StarIcon,
  ShieldCheckIcon,
  WifiIcon,
  TruckIcon,
  TvIcon,
  HeartIcon,
  UserGroupIcon,
  BuildingOffice2Icon,
  BoltIcon,
  CheckBadgeIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import api from "../api/api";
import Footer from "../components/Footer";

export default function CentreDetails() {
  const { centreId } = useParams();
  const navigate = useNavigate();

  const [centre, setCentre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);

  useEffect(() => {
    const fetchCentreDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/centre/${centreId}`);
        setCentre(res.data);
        if (res.data.centre_services?.length > 0) {
          setSelectedPrice(res.data.centre_services[0].service_pricing[0]?.price || 0);
        }
      } catch (err) {
        console.error("Failed to fetch centre details", err);
        setError("Could not load centre details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCentreDetails();
  }, [centreId]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Centre Details...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-600">❌ {error}</div>;
  if (!centre) return <div className="min-h-screen flex items-center justify-center">❌ Centre not found</div>;

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-6 py-8">
        <button onClick={() => navigate(-1)} className="text-teal-600 mb-6 flex items-center gap-1 font-medium hover:underline">
          ← Back to Search
        </button>

        {/* Header/Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200"
            alt={centre.name}
            className="md:col-span-2 h-80 w-full object-cover rounded-2xl shadow-sm"
          />
          <div className="hidden md:grid gap-4">
            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800"
              alt="Theatre"
              className="h-38 w-full object-cover rounded-2xl shadow-sm"
            />
            <div className="h-38 bg-teal-800 rounded-2xl flex flex-col items-center justify-center text-white p-4 text-center">
              <span className="text-2xl font-bold">{centre.centre_machines?.length || 0}+</span>
              <span className="text-xs uppercase tracking-wider">Dialysis Machines</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* LEFT CONTENT */}
          <div className="md:col-span-2 space-y-8">
            {/* Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                    {centre.name}
                    <ShieldCheckIcon className="w-8 h-8 text-teal-500" />
                  </h1>
                  <p className="flex items-center gap-2 text-gray-500 mt-2">
                    <MapPinIcon className="w-5 h-5 text-gray-400" />
                    {centre.address}, {centre.city}, {centre.state}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-yellow-500 font-bold text-lg justify-end">
                    <StarIcon className="w-5 h-5 fill-current" />
                    4.8
                  </div>
                  <p className="text-xs text-gray-400 font-medium">120+ Verifed Reviews</p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-gray-800 text-lg">About this Centre</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">
                  {centre.description || "A premier dialysis facility committed to providing high-quality care and advanced medical technology to its patients."}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-600 border-t pt-6 border-gray-50">
                <div className="flex items-center gap-2">
                  <span className="bg-teal-50 p-2 rounded-lg text-teal-600 font-bold">REG</span>
                  <span>{centre.medical_reg_no || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">📞</span>
                  <span>{centre.contact_number}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">✉️</span>
                  <span>{centre.email}</span>
                </div>
              </div>
            </div>

            {/* Services & Pricing */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Available Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {centre.centre_services?.map((svc) => (
                  <div
                    key={svc.service_id}
                    className={`border rounded-2xl p-4 transition-all cursor-pointer ${selectedPrice === svc.service_pricing[0]?.price
                        ? "border-teal-500 bg-teal-50/30"
                        : "border-gray-100 hover:border-teal-200 hover:bg-gray-50"
                      }`}
                    onClick={() => setSelectedPrice(svc.service_pricing[0]?.price || 0)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800">{svc.service_name}</h4>
                      <CheckBadgeIcon className={`w-5 h-5 ${selectedPrice === svc.service_pricing[0]?.price ? "text-teal-500" : "text-gray-200"}`} />
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{svc.category}</p>
                    <p className="text-xl font-black text-teal-700">₹{svc.service_pricing[0]?.price || "N/A"}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Facilities / Amenities */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Centre Facilities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {centre.centre_facilities?.[0]?.hep_b_unit && <AmenityItem icon={<ShieldCheckIcon className="w-5 h-5" />} label="Hep-B Unit" />}
                {centre.centre_facilities?.[0]?.hep_c_unit && <AmenityItem icon={<ShieldCheckIcon className="w-5 h-5" />} label="Hep-C Unit" />}
                {centre.centre_facilities?.[0]?.isolation_room && <AmenityItem icon={<BuildingOffice2Icon className="w-5 h-5" />} label="Isolation" />}
                {centre.centre_facilities?.[0]?.icu_dialysis && <AmenityItem icon={<HeartIcon className="w-5 h-5" />} label="ICU Dialysis" />}
                <AmenityItem icon={<WifiIcon className="w-5 h-5" />} label="Free WiFi" />
                <AmenityItem icon={<TvIcon className="w-5 h-5" />} label="Smart TV" />
                <AmenityItem icon={<BoltIcon className="w-5 h-5" />} label="24x7 Power" />
                <AmenityItem icon={<UserGroupIcon className="w-5 h-5" />} label="Top Staff" />
              </div>
            </div>
          </div>

          {/* RIGHT COL - Sticky Booking Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl shadow-teal-900/5 border border-gray-100 p-8 sticky top-24">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-black text-teal-600">₹{selectedPrice}</span>
                <span className="text-gray-400 font-medium">/ session</span>
              </div>
              <p className="text-sm text-green-600 font-medium flex items-center gap-1 mb-6">
                <CheckBadgeIcon className="w-4 h-4" /> Best Price Guaranteed
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                  <ClockIcon className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Operating Hours</p>
                    <p className="text-sm font-semibold text-gray-700">08:00 AM - 10:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                  <BuildingOffice2Icon className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Total Capacity</p>
                    <p className="text-sm font-semibold text-gray-700">{centre.centre_facilities?.[0]?.total_chairs || 0} Chairs</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate(`/book-dialysis/${centreId}`)}
                className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-teal-700 shadow-lg shadow-teal-500/20 active:scale-[0.98] transition-all"
              >
                Book This Centre
              </button>

              <p className="text-center text-xs text-gray-400 mt-6 font-medium">
                No payment needed upfront! <br /> Pay after the session at the centre.
              </p>

              <div className="mt-10 border-t border-gray-50 pt-8">
                <h4 className="font-bold text-gray-800 mb-4">What's included?</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" /> 4-hour High-flux Dialysis
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" /> All session consumables
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" /> Specialist consultation
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

function AmenityItem({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="p-3 bg-gray-50 rounded-2xl text-gray-400">{icon}</div>
      <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">{label}</span>
    </div>
  );
}
