const CartSkeleton = () => {
  return (
    <div className="flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-32 pt-14 mb-20 animate-pulse">
      <div className="flex flex-col w-full">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 border-b pb-6">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            <div className="h-6 bg-gray-200 rounded w-24"></div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead className="text-left border-b">
                <tr>
                  <th className="pb-6">
                    <div className="h-5 bg-gray-200 rounded w-32"></div>
                  </th>
                  <th className="pb-6 md:px-4 px-1">
                    <div className="h-5 bg-gray-200 rounded w-16"></div>
                  </th>
                  <th className="pb-6 md:px-4 px-1">
                    <div className="h-5 bg-gray-200 rounded w-20"></div>
                  </th>
                  <th className="pb-6 text-right">
                    <div className="h-5 bg-gray-200 rounded w-20 ml-auto"></div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((item) => (
                  <tr key={item} className="border-b">
                    <td className="py-4">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                        </div>
                        <div className="space-y-2 hidden md:block">
                          <div className="h-4 bg-gray-200 rounded w-32"></div>
                          <div className="h-3 bg-gray-200 rounded w-16"></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 md:px-4 px-1">
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </td>
                    <td className="py-4 md:px-4 px-1">
                      <div className="flex items-center md:gap-2 gap-1">
                        <div className="w-4 h-4 bg-gray-200 rounded"></div>
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                        <div className="w-4 h-4 bg-gray-200 rounded"></div>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <div className="h-4 bg-gray-200 rounded w-20 ml-auto"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Summary Skeleton */}
        <div className="text-base max-w-lg ml-auto w-full mt-10">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-5 bg-gray-200 rounded w-20"></div>
              <div className="h-5 bg-gray-200 rounded w-16"></div>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-5 bg-gray-200 rounded w-24"></div>
              <div className="h-5 bg-gray-200 rounded w-12"></div>
            </div>

            <div className="flex justify-between items-center py-2.5 border-b">
              <div className="h-5 bg-gray-200 rounded w-20"></div>
              <div className="h-5 bg-gray-200 rounded w-16"></div>
            </div>

            <div className="flex justify-between items-center py-2.5">
              <div className="h-6 bg-gray-200 rounded w-16"></div>
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </div>
          </div>

          <div className="h-14 bg-gray-200 rounded-lg w-full mt-4"></div>
        </div>
      </div>
    </div>
  );
};

export default CartSkeleton;
