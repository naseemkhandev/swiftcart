const CartSkeleton = () => {
  return (
    <div className="flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-32 pt-14 mb-20 animate-pulse">
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b border-gray-500/30 pb-6">
          <div className="h-8 bg-gray-200 rounded w-48"></div>
          <div className="h-6 bg-gray-200 rounded w-24"></div>
        </div>

        {/* Table Header */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            <div className="flex gap-4 pb-6">
              <div className="flex-1 h-5 bg-gray-200 rounded w-32"></div>
              <div className="h-5 bg-gray-200 rounded w-16"></div>
              <div className="h-5 bg-gray-200 rounded w-20"></div>
              <div className="h-5 bg-gray-200 rounded w-20"></div>
            </div>

            {/* Cart Items Skeleton */}
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 py-4 border-t border-gray-200"
              >
                {/* Product Image and Details */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>

                {/* Price */}
                <div className="h-4 bg-gray-200 rounded w-16"></div>

                {/* Quantity */}
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-200 rounded"></div>
                  <div className="w-6 h-6 bg-gray-200 rounded"></div>
                  <div className="w-6 h-6 bg-gray-200 rounded"></div>
                </div>

                {/* Subtotal */}
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Summary Skeleton */}
      <div className="md:w-96 h-full w-full">
        <div className="bg-gray-100 rounded-lg p-6 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-32"></div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <div className="h-5 bg-gray-200 rounded w-16"></div>
              <div className="h-5 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
          <div className="h-12 bg-gray-200 rounded-lg w-full mt-4"></div>
        </div>
      </div>
    </div>
  );
};

export default CartSkeleton;
