export default function Success() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow p-10 text-center">
        <div className="w-14 h-14 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-green-600 text-2xl">✓</span>
        </div>
        <h2 className="text-xl font-semibold mb-2">
          Registration Successful!
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Your centre has been registered successfully. Our team will review your application soon.
        </p>
        <a
          href="/centre-login"
          className="bg-teal-500 text-white px-8 py-2 rounded-md hover:bg-teal-600 transition-all font-medium inline-block"
        >
          Go to Login
        </a>
      </div>
    </div>
  );
}
