export default function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex gap-6 animate-pulse">
      {/* Image Skeleton */}
      <div className="w-52 h-40 bg-gray-200 rounded-lg shrink-0"></div>

      {/* Content Skeleton */}
      <div className="flex-1 space-y-4">
        <div className="flex justify-between">
          <div className="space-y-3 w-1/2">
            {/* Title */}
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            {/* Location */}
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            {/* Rating */}
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>
          <div className="space-y-3 w-1/4 flex flex-col items-end">
            {/* Price label */}
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            {/* Price value */}
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>

        {/* Buttons Skeleton */}
        <div className="flex gap-4 mt-8 pt-2">
          <div className="h-12 bg-gray-200 rounded-lg flex-1"></div>
          <div className="h-12 bg-gray-200 rounded-lg flex-1"></div>
        </div>
      </div>
    </div>
  );
}
