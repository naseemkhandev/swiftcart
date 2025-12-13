import React from "react";

const ProductListSkeleton = () => {
  return (
    <div className="w-full md:p-10 p-4">
      <div className="h-3 w-32 bg-gray-200 rounded-full mb-1 animate-pulse"></div>
      <div className="h-3 w-64 bg-gray-200 rounded-full mb-4 animate-pulse"></div>
      <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
        <table className="table-fixed w-full overflow-hidden">
          <thead className="text-gray-900 text-sm text-left">
            <tr>
              <th className="w-2/3 md:w-2/5 px-4 py-3 font-medium truncate">
                Product
              </th>
              <th className="px-4 py-3 font-medium truncate max-sm:hidden">
                Category
              </th>
              <th className="px-4 py-3 font-medium truncate">Price</th>
              <th className="px-4 py-3 font-medium truncate text-right max-sm:hidden">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-500">
            {[...Array(5)].map((_, index) => (
              <tr key={index} className="border-t border-gray-500/20">
                <td className="md:px-4 pl-2 md:pl-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gray-200 rounded animate-pulse size-16"></div>
                    <div className="flex flex-col gap-1">
                      <div className="h-3 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded-full w-32 animate-pulse"></div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">
                  <div className="flex flex-col gap-1">
                    <div className="h-3 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded-full w-32 animate-pulse"></div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    <div className="h-3 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded-full w-32 animate-pulse"></div>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">
                  <div className="flex items-center justify-end gap-1">
                    <div className="h-9 bg-gray-200 rounded-md w-20 animate-pulse"></div>
                    <div className="h-9 bg-gray-200 rounded-md w-9 animate-pulse"></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductListSkeleton;
