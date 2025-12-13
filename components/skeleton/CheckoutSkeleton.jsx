const CheckoutSkeleton = () => {
  return (
    <div className="w-full max-w-7xl mx-auto p-5 flex flex-col lg:flex-row gap-8 h-screen overflow-auto">
      {/* Order Summary Skeleton - Left Side */}
      <div className="flex-1 w-full md:pr-5">
        <div className="flex flex-col gap-5 w-full select-none flex-grow h-full">
          {/* Title Skeleton */}
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-96 max-w-full"></div>
          </div>

          {/* Product Items Skeleton */}
          <div className="flex flex-col justify-between gap-5 mt-3 xl:mt-5 flex-grow h-full overflow-auto">
            <div className="w-full flex-grow overflow-auto h-full space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b pb-4 animate-pulse"
                >
                  <div className="rounded-lg overflow-hidden bg-gray-200 md:size-20 size-16"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Totals Skeleton (Desktop) */}
          <div className="text-base max-lg:hidden space-y-2 animate-pulse">
            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-12"></div>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>

            <div className="flex justify-between items-center py-2.5 text-lg">
              <div className="h-6 bg-gray-200 rounded w-16"></div>
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Details Skeleton - Right Side */}
      <div className="flex-1 w-full">
        <div className="w-full flex-grow flex flex-col gap-2 md:gap-3 h-full lg:border-l lg:pl-10 lg:mt-0">
          {/* Title Skeleton */}
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-96 max-w-full"></div>
          </div>

          {/* Form Skeleton */}
          <div className="bg-white rounded-lg flex-grow flex flex-col gap-2 md:gap-3 xl:gap-5 mt-3 xl:mt-5 overflow-auto animate-pulse">
            {/* Saved Address Dropdown Skeleton */}
            <div className="w-full">
              <div className="h-4 bg-gray-200 rounded w-36 mb-2"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>

            {/* First Name and Last Name Grid */}
            <div className="grid xl:grid-cols-2 gap-2 md:gap-3 w-full">
              <div className="w-full">
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="w-full">
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="h-4 bg-gray-200 rounded w-28 mb-2"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>

            {/* Street Address */}
            <div>
              <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>

            {/* City and State Grid */}
            <div className="grid xl:grid-cols-2 gap-2 md:gap-3 w-full">
              <div>
                <div className="h-4 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
            </div>

            {/* Zipcode */}
            <div>
              <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>

            {/* Phone */}
            <div>
              <div className="h-4 bg-gray-200 rounded w-16 mb-2"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>

            {/* Save Address Checkbox */}
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-48"></div>
            </div>

            {/* Payment Method Section */}
            <div>
              <div className="h-5 bg-gray-200 rounded w-40 mb-3"></div>
              <div className="rounded-xl mb-5 flex flex-col gap-3">
                {/* Payment Cards Skeleton */}
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="border rounded-lg p-4 flex items-center gap-3"
                  >
                    <div className="h-5 w-5 bg-gray-200 rounded-full"></div>
                    <div className="size-8 bg-gray-200 rounded"></div>
                    <div className="h-5 bg-gray-200 rounded w-32"></div>
                  </div>
                ))}

                {/* Security Badge Skeleton */}
                <div className="bg-gray-100 rounded-xl p-4 flex items-center gap-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary Totals Skeleton (Mobile) */}
            <div className="text-base lg:hidden space-y-2">
              <div className="flex justify-between items-center py-2.5 border-b">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>

              <div className="flex justify-between items-center py-2.5 border-b">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
              </div>

              <div className="flex justify-between items-center py-2.5 border-b">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>

              <div className="flex justify-between items-center py-2.5 text-lg">
                <div className="h-6 bg-gray-200 rounded w-16"></div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </div>
            </div>
          </div>

          {/* Place Order Button Skeleton */}
          <div className="h-14 bg-gray-200 rounded w-full mt-4 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSkeleton;
