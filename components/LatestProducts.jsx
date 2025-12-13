import React from "react";
import ProductCard from "./ProductCard";
import PorductCardSkeleton from "./skeleton/PorductCardSkeleton";
import { useAppContext } from "@/context/AppContext";
import { HandbagIcon } from "lucide-react";

const LatestProducts = () => {
  const { products, loading, router } = useAppContext();

  const latestProducts = products
    ? products.length > 10
      ? products.slice(10, 20)
      : []
    : [];

  return (
    <div className="flex flex-col items-center pt-14">
      {!loading ? (
        <>
          <p className="text-2xl font-medium text-left w-full">
            Latest products
          </p>
          {latestProducts && latestProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 flex-col items-center gap-6 mt-6 pb-14 w-full">
                {latestProducts.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
              {/* <button
                onClick={() => {
                  router.push("/all-products");
                }}
                className="px-12 py-2.5 border rounded text-gray-500/70 hover:bg-slate-50/90 transition"
              >
                See more
              </button> */}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 space-y-1">
              <HandbagIcon className="w-12 h-12 stroke-1 mb-3" />
              <h2 className="text-lg font-medium">
                No products available right now.
              </h2>
              <p className="text-gray-500">
                Please check back later for new arrivals!
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 flex-col items-center gap-6 mt-6 pb-14 w-full">
          {[...Array(10)].map((_, index) => (
            <PorductCardSkeleton key={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default LatestProducts;
