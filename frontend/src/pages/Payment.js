import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    CreditCard, ShieldCheck, Lock, CheckCircle2, ChevronRight, AlertCircle, Building2, Calendar, Clock
} from "lucide-react";
import api from "../api/api";
import Footer from "../components/Footer";

export default function Payment() {
    const location = useLocation();
    const navigate = useNavigate();
    const bookingData = location.state;

    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("card");

    useEffect(() => {
        if (!bookingData) {
            navigate("/book-dialysis");
        }
    }, [bookingData, navigate]);

    const handlePayment = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setError("");

        // Simulate Payment Gateway Delay
        setTimeout(async () => {
            try {
                const res = await api.post("/bookings/confirm", {
                    patientId: parseInt(bookingData.patientId),
                    chairId: bookingData.chairId,
                    date: bookingData.date,
                    slotTime: bookingData.slotTime,
                });

                if (res.data.appointmentId) {
                    setSuccess(true);
                    setTimeout(() => {
                        navigate("/dashboard");
                    }, 3000);
                }
            } catch (err) {
                setError(err.response?.data?.error || "Payment successful, but booking failed. Please contact support.");
            } finally {
                setProcessing(false);
            }
        }, 2000);
    };

    if (!bookingData) return null;

    if (success) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 bg-gradient-to-b from-teal-50 to-white text-center">
                <div className="bg-teal-100 p-6 rounded-full text-teal-600 mb-6 animate-bounce">
                    <CheckCircle2 size={64} />
                </div>
                <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Payment Successful!</h1>
                <p className="text-slate-500 text-lg mb-8 max-w-md">
                    Your dialysis session at <span className="font-bold text-slate-700">{bookingData.centreName}</span> has been confirmed. Redirecting to your dashboard...
                </p>
                <div className="w-12 h-1 bg-teal-500 rounded-full animate-pulse"></div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-8">
                    <span className="hover:text-teal-600 cursor-pointer" onClick={() => navigate(-1)}>Booking</span>
                    <ChevronRight size={14} />
                    <span className="text-slate-900 font-bold">Secure Checkout</span>
                </div>

                <div className="grid lg:grid-cols-12 gap-10">
                    {/* LEFT: Payment Form */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-bold flex items-center gap-2">
                                        <Lock size={20} className="text-teal-400" />
                                        Secure Payment
                                    </h2>
                                    <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-bold">Encrypted & Secure Transaction</p>
                                </div>
                                <ShieldCheck size={48} className="text-teal-500 opacity-50" />
                            </div>

                            <div className="p-8">
                                <div className="flex gap-4 mb-8">
                                    <button
                                        onClick={() => setPaymentMethod("card")}
                                        className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === "card" ? "border-teal-500 bg-teal-50" : "border-slate-100"}`}
                                    >
                                        <CreditCard className={paymentMethod === "card" ? "text-teal-600" : "text-slate-400"} />
                                        <span className={`text-sm font-bold ${paymentMethod === "card" ? "text-teal-800" : "text-slate-500"}`}>Credit / Debit</span>
                                    </button>
                                    <button
                                        onClick={() => setPaymentMethod("upi")}
                                        className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === "upi" ? "border-teal-500 bg-teal-50" : "border-slate-100"}`}
                                    >
                                        <span className={`text-xl font-black ${paymentMethod === "upi" ? "text-teal-600" : "text-slate-400"}`}>UPI</span>
                                        <span className={`text-sm font-bold ${paymentMethod === "upi" ? "text-teal-800" : "text-slate-500"}`}>GPay, PhonePe</span>
                                    </button>
                                </div>

                                <form onSubmit={handlePayment} className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Cardholder Name</label>
                                        <input type="text" required placeholder="John Doe" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Card Number</label>
                                        <div className="relative">
                                            <input type="text" required placeholder="0000 0000 0000 0000" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all pl-12" />
                                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Expiry Date</label>
                                            <input type="text" required placeholder="MM / YY" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-mono" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">CVV</label>
                                            <input type="password" required placeholder="•••" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-mono" />
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-start gap-3 text-sm border border-red-100">
                                            <AlertCircle size={18} className="mt-0.5 shrink-0" />
                                            <p>{error}</p>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-teal-500/20 active:scale-[0.98] disabled:opacity-50"
                                    >
                                        {processing ? "Processing Transaction..." : `Pay ₹${bookingData.amount}`}
                                    </button>
                                </form>
                            </div>

                            <div className="bg-slate-50 p-6 flex items-center justify-center gap-6 text-slate-400 border-t border-slate-100">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                                    <ShieldCheck size={16} /> PCI-DSS Compliant
                                </div>
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                                    <Lock size={16} /> SSL Secured
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sticky top-24">
                            <h3 className="text-xl font-bold text-slate-800 mb-6">Booking Summary</h3>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="bg-teal-50 p-4 rounded-2xl text-teal-600">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Selected Centre</p>
                                        <h4 className="font-bold text-slate-800 leading-tight">{bookingData.centreName}</h4>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex gap-3">
                                        <div className="bg-slate-50 p-3 rounded-xl text-slate-400">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</p>
                                            <p className="text-sm font-bold text-slate-800">{new Date(bookingData.date).toDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="bg-slate-50 p-3 rounded-xl text-slate-400">
                                            <Clock size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Shift</p>
                                            <p className="text-sm font-bold text-slate-800 capitalize">{bookingData.slotTime}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-200">
                                    <div className="flex justify-between items-center text-sm mb-2">
                                        <span className="text-slate-500 font-medium">Treatment Fee</span>
                                        <span className="text-slate-800 font-bold">₹{bookingData.amount}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 font-medium">Processing Fee</span>
                                        <span className="text-teal-600 font-bold italic tracking-wider">FREE</span>
                                    </div>
                                    <hr className="my-4 border-slate-200" />
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-black text-slate-800 tracking-tight uppercase">Total Amount</span>
                                        <span className="text-2xl font-black text-teal-600">₹{bookingData.amount}</span>
                                    </div>
                                </div>

                                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3 items-start">
                                    <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                                    <p className="text-xs text-amber-700 font-medium leading-relaxed">
                                        By completing this payment, you agree to our cancellation policy. Cancellations made within 24 hours of the appointment may incur a small fee.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
