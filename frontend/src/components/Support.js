import { useNavigate } from "react-router-dom";
import {
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function Support() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#0F172A]">
          Need Help?
        </h2>
        <p className="mt-2 text-[#64748B]">
          Our support team is available 24/7 to assist you
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-4xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Email */}
        <a
          href="mailto:support@dialyflow.com"
          className="bg-[#F8FAFC] rounded-2xl p-10 text-center hover:shadow-md transition"
        >
          <EnvelopeIcon className="w-8 h-8 mx-auto text-brand mb-4" />
          <p className="text-[#64748B]">Email Us</p>
          <p className="font-medium text-[#0F172A]">
            support@dialyflow.com
          </p>
        </a>

        {/* Phone */}
        <a
          href="tel:+911800123456"
          className="bg-[#F8FAFC] rounded-2xl p-10 text-center hover:shadow-md transition"
        >
          <PhoneIcon className="w-8 h-8 mx-auto text-brand mb-4" />
          <p className="text-[#64748B]">Call Us</p>
          <p className="font-medium text-[#0F172A]">
            +91 1800 123 456
          </p>
        </a>
      </div>

      {/* Contact Support Button */}
      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/contact")}
          className="bg-brand text-white px-8 py-4 rounded-lg font-medium shadow hover:bg-teal-600 transition"
        >
          Contact Support
        </button>
      </div>
    </section>
  );
}
