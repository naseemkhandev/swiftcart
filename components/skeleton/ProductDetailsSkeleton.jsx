const ProductDetailsSkeleton = () => {
  return (
    <div className="px-6 md:px-16 lg:px-32 pt-14 space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="md:px-5 lg:px-16 xl:px-20">
          <div className="rounded-lg overflow-hidden bg-gray-200 mb-4 animate-pulse aspect-square"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="rounded-lg overflow-hidden bg-gray-200 animate-pulse aspect-square"
              ></div>
            ))}
          </div>
        </div>

        {/* Product Details Section */}
        <div className="flex flex-col">
          <div className="h-9 bg-gray-200 rounded w-3/4 mb-4 animate-pulse"></div>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-4 w-4 bg-gray-200 rounded animate-pulse"
                ></div>
              ))}
            </div>
            <div className="h-4 w-8 bg-gray-200 rounded animate-pulse"></div>
          </div>

          <div className="space-y-2 mt-3">
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
          </div>

          <div className="h-9 bg-gray-200 rounded w-40 mt-6 animate-pulse"></div>

          <hr className="bg-gray-300 my-6" />

          <div className="space-y-3">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="flex gap-16">
                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
              </div>
            ))}
          </div>

          <div className="flex items-center mt-10 gap-4">
            <div className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
            <div className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="flex flex-col items-center">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-16 mb-4 pb-14 w-full">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex flex-col">
              <div className="bg-gray-200 rounded-lg aspect-square animate-pulse mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
