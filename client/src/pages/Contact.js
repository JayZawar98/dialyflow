import { useState, useEffect } from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import Footer from "../components/Footer";

export default function Contact() {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);

    // Reset form
    e.target.reset();

    // Auto close popup
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <>
      <div className="bg-white min-h-screen py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="mt-3 text-gray-600">
            Have questions? We're here to help
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* LEFT: FORM */}
          <div className="bg-white rounded-2xl border p-8 shadow-sm">
            <h3 className="font-semibold text-lg mb-6">Send us a Message</h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your full name"
                required
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />

              <input
                type="email"
                placeholder="your.email@example.com"
                required
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />

              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />

              <textarea
                rows="4"
                placeholder="How can we help you?"
                required
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-medium transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT: INFO CARDS */}
          <div className="space-y-6">

            {/* Email */}
            <a
              href="mailto:support@dialyflow.com"
              className="border rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition"
            >
              <EnvelopeIcon className="w-6 h-6 text-teal-500 mt-1" />
              <div>
                <p className="font-semibold">Email Support</p>
                <p className="text-gray-600">support@dialyflow.com</p>
                <p className="text-sm text-gray-500">
                  We'll respond within 24 hours
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+9118001234567"
              className="border rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition"
            >
              <PhoneIcon className="w-6 h-6 text-teal-500 mt-1" />
              <div>
                <p className="font-semibold">Phone Support</p>
                <p className="text-gray-600">+91 1800 123 4567</p>
                <p className="text-sm text-gray-500">
                  Mon–Sat, 9 AM – 6 PM IST
                </p>
              </div>
            </a>

            {/* Address */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=DialyFlow+Healthcare+Mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="border rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition"
            >
              <MapPinIcon className="w-6 h-6 text-teal-500 mt-1" />
              <div>
                <p className="font-semibold">Office Address</p>
                <p className="text-gray-600">
                  DialyFlow Healthcare Pvt. Ltd.<br />
                  123 Medical Plaza<br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>
            </a>

          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center shadow-xl">
            <CheckCircleIcon className="w-12 h-12 text-teal-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">
              Message Sent Successfully
            </h3>
            <p className="text-gray-600 mt-2">
              Our team will get back to you shortly.
            </p>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
