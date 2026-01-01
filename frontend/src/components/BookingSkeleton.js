export default function BookingSkeleton() {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-center animate-pulse">
      <div className="space-y-2 w-1/2">
        {/* Date */}
        <div className="h-5 bg-gray-200 rounded w-1/2"></div>
         {/* Details */}
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
      {/* Status Badge */}
      <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
    </div>
  );
}
