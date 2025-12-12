const OrdersSkeleton = () => {
  return (
    <div className="md:p-10 p-4 space-y-5">
      <div>
        <div className="h-3 w-32 bg-gray-200 rounded-full mb-1 animate-pulse"></div>
        <div className="h-3 w-64 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
      <div className="max-w-4xl rounded-md">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-5 justify-between p-5 border-t border-gray-300"
          >
            <div className="flex-1 flex gap-5 max-w-80">
              <div className="w-16 h-16 bg-gray-200 rounded animate-pulse"></div>
              <div className="flex flex-col gap-3 flex-1">
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-40 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-36 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
            </div>
            <div className="h-6 bg-gray-200 rounded w-16 my-auto animate-pulse"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-36 animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersSkeleton;
