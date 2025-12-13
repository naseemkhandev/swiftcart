"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import PorductCardSkeleton from "@/components/skeleton/PorductCardSkeleton";
import { useAppContext } from "@/context/AppContext";
import { HandbagIcon } from "lucide-react";

const AllProducts = () => {
  const { products, loading } = useAppContext();

  return (
    <div className="min-h-screen h-full flex flex-col">
      <Navbar />
      {!loading ? (
        <div className="flex flex-col items-start px-6 md:px-16 lg:px-32 grow">
          {products && products.length > 0 && (
            <>
              <div className="flex flex-col items-end pt-12">
                <p className="text-2xl font-medium">All products</p>
                <div className="w-16 h-0.5 bg-emerald-600 rounded-full"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 flex-col items-center gap-6 mt-12 pb-14 w-full">
                {products.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
            </>
          )}
          {(!products || products.length === 0) && (
            <div className="flex flex-col items-center justify-center space-y-1 grow h-full w-full py-10">
              <HandbagIcon className="w-12 h-12 stroke-1 mb-3" />
              <h2 className="text-lg font-medium">
                No products available right now.
              </h2>
              <p className="text-gray-500">
                Please check back later for new arrivals!
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-start px-6 md:px-16 lg:px-32 grow">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 flex-col items-center gap-6 mt-12 pb-14 w-full">
            {[...Array(20)].map((_, index) => (
              <PorductCardSkeleton key={index} />
            ))}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default AllProducts;
