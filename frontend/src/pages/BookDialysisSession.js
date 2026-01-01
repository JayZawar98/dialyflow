import { useState, useEffect, useMemo } from "react";
import CardSkeleton from "../components/CardSkeleton";
import { useNavigate } from "react-router-dom";
import {
  MapPinIcon,
  StarIcon,
  ShieldCheckIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import api from "../api/api";
import Footer from "../components/Footer";

const ALL_FILTERS = [
  "Hep-B Isolated",
  "Hep-C Isolated",
  "ICU Dialysis",
  "Isolation Room",
  "Insurance Accepted",
  "24x7 Available",
];

export default function BookDialysisSession() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [centres, setCentres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCentres();
  }, []);

  const fetchCentres = async () => {
    setLoading(true);
    try {
      const res = await api.get("/centre");
      setCentres(res.data);
    } catch (err) {
      console.error("Failed to fetch centres");
    } finally {
      setLoading(false);
    }
  };

  const filteredCentres = useMemo(() => {
    return centres.filter((c) => {
      const searchMatch =
        c.name?.toLowerCase().includes(search.toLowerCase()) ||
        c.city?.toLowerCase().includes(search.toLowerCase()) ||
        c.state?.toLowerCase().includes(search.toLowerCase());

      // Mocking filter matching based on backend facility tags if they were implemented
      const filterMatch = activeFilters.length === 0; // Simplified for now

      return searchMatch && filterMatch;
    });
  }, [search, activeFilters, centres]);

  const toggleFilter = (filter) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Find Dialysis Centres
        </h1>
        <p className="text-gray-600 mt-1">
          Search and book verified dialysis centres across India
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-8">
          {/* Filters */}
          <div className="bg-white rounded-xl shadow p-6 h-fit">
            <h3 className="font-semibold mb-4">Filters</h3>
            {ALL_FILTERS.map((f) => (
              <label key={f} className="flex items-center gap-2 mb-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeFilters.includes(f)}
                  onChange={() => toggleFilter(f)}
                />
                {f}
              </label>
            ))}
            <button onClick={() => setActiveFilters([])} className="mt-4 w-full border rounded-lg py-2 text-sm">
              Clear Filters
            </button>
          </div>

          {/* Listings */}
          <div className="md:col-span-3">
            <div className="relative mb-6">
              <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by city, state or centre name"
                className="w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-teal-500"
              />
            </div>


            {loading ? (
              <div className="space-y-6">
                 <CardSkeleton />
                 <CardSkeleton />
                 <CardSkeleton />
              </div>
            ) : filteredCentres.length > 0 ? (
              <div className="space-y-6">
                {filteredCentres.map((c) => (
                  <div key={c.centre_id} className="bg-white rounded-xl shadow p-6 flex gap-6">
                    <img
                      src="https://images.unsplash.com/photo-1758691463198-dc663b8a64e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                      alt={c.name}
                      className="w-52 h-40 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-lg font-semibold flex items-center gap-2">
                            {c.name}
                            <ShieldCheckIcon className="w-5 h-5 text-teal-500" />
                          </h3>
                          <p className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                            <MapPinIcon className="w-4 h-4" />
                            {c.city}, {c.state}
                          </p>
                          <p className="flex items-center gap-1 text-sm mt-2">
                            <StarIcon className="w-4 h-4 text-yellow-500" />
                            4.5 (Verified)
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Starting from</p>
                          <p className="text-2xl font-bold text-teal-600">
                            ₹{c.centre_services?.[0]?.service_pricing?.[0]?.price || "2,500"}
                          </p>
                          <p className="text-sm text-gray-500">per session</p>
                        </div>
                      </div>
                      <div className="flex gap-4 mt-8">
                        <button
                          onClick={() => navigate(`/centre/${c.centre_id}`)}
                          className="flex-1 border rounded-lg py-3 font-medium transition active:scale-95"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => {
                            const token = localStorage.getItem("token");
                            if (!token) {
                              navigate("/patient-login", {
                                state: { alertMessage: "Please login first to use Quick Book." },
                              });
                            } else {
                              navigate(`/book-dialysis/${c.centre_id}`);
                            }
                          }}
                          className="flex-1 bg-teal-600 text-white rounded-lg py-3 font-medium transition active:scale-95 shadow-md shadow-teal-100"
                        >
                          Quick Book
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
               <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                 <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MagnifyingGlassIcon className="w-8 h-8 text-gray-400" />
                 </div>
                 <h3 className="text-lg font-semibold text-gray-900">No centres found</h3>
                 <p className="text-gray-500 max-w-sm mx-auto mt-2">
                   We couldn't find any dialysis centres matching "{search}". Try searching for a different city.
                 </p>
                 <button 
                   onClick={() => setSearch('')}
                   className="mt-6 text-teal-600 font-medium hover:underline"
                 >
                   Clear Search
                 </button>
               </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
