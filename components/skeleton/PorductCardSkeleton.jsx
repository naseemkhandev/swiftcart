const PorductCardSkeleton = () => {
  return (
    <div className="flex flex-col items-start gap-0.5 max-w-[200px] w-full">
      <div className="relative bg-gray-200 rounded-lg w-full h-52 animate-pulse"></div>

      <div className="h-4 bg-gray-200 rounded-full w-3/4 pt-2 mt-2 animate-pulse"></div>
      <div className="h-3 bg-gray-200 rounded-full w-full max-sm:hidden animate-pulse"></div>

      <div className="flex items-center gap-2 mt-1">
        <div className="h-3 bg-gray-200 rounded w-6 animate-pulse"></div>
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="h-3 w-3 bg-gray-200 rounded animate-pulse"
            ></div>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-between w-full mt-1">
        <div className="h-5 bg-gray-200 rounded w-16 animate-pulse"></div>
        <div className="max-sm:hidden h-7 bg-gray-200 rounded-full w-20 animate-pulse"></div>
      </div>
    </div>
  );
};

export default PorductCardSkeleton;
