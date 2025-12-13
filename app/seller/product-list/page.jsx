"use client";
import { assets } from "@/assets/assets";
import ProductListSkeleton from "@/components/skeleton/seller/ProductListSkeleton";
import { useAppContext } from "@/context/AppContext";
import axios from "axios";
import { TrashIcon } from "lucide-react";
import { HandbagIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ProductList = () => {
  const { router, getToken, user } = useAppContext();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchSellerProduct = async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get("/api/product/seller-list", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setProducts(data.products);
        setLoading(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchSellerProduct();
    }
  }, [user]);

  const handleDelete = async (productId) => {
    if (
      process.env.NEXT_PUBLIC_DEMO_PREVIEW_MODE === "true" &&
      user?.primaryEmailAddress?.emailAddress !==
        process.env.NEXT_PUBLIC_ADMIN_EMAIL
    ) {
      toast.error("This action is disabled in Demo Account");
      return;
    }

    // Confirm before deleting
    if (
      !window.confirm(
        "Are you sure you want to delete this product? This will also delete all product images."
      )
    ) {
      return;
    }

    try {
      setDeletingId(productId);
      const token = await getToken();

      const { data } = await axios.delete(
        `/api/product/delete?id=${productId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        toast.success(data.message);
        // Remove the deleted product from the state
        setProducts(products.filter((product) => product._id !== productId));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex-1 grow overflow-auto flex flex-col justify-between">
      {loading ? (
        <ProductListSkeleton />
      ) : (
        <div className="w-full md:p-10 p-4">
          <h2 className="pb-4 text-lg font-medium">All Product</h2>
          <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
            <table className=" table-fixed w-full overflow-hidden">
              <thead className="text-gray-900 text-sm text-left">
                <tr>
                  <th className="w-2/3 md:w-2/5 px-4 py-3 font-medium truncate">
                    Product
                  </th>
                  <th className="px-4 py-3 font-medium truncate max-sm:hidden">
                    Category
                  </th>
                  <th className="px-4 py-3 font-medium truncate">Price</th>
                  <th className="px-4 py-3 font-medium truncate max-sm:hidden text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-500">
                {products.map((product, index) => (
                  <tr key={index} className="border-t border-gray-500/20">
                    <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                      <div className="bg-gray-500/10 rounded p-2">
                        <Image
                          src={product.image[0]}
                          alt="product Image"
                          className="w-16"
                          width={1280}
                          height={720}
                        />
                      </div>
                      <span className="truncate w-full">{product.name}</span>
                    </td>
                    <td className="px-4 py-3 max-sm:hidden">
                      {product.category}
                    </td>
                    <td className="px-4 py-3">${product?.offerPrice}</td>
                    <td className="px-4 py-3 max-sm:hidden">
                      <div className="flex items-center justify-end gap-x-1">
                        <button
                          onClick={() => router.push(`/product/${product._id}`)}
                          className="flex items-center gap-1 px-1.5 md:px-3.5 py-2 bg-emerald-600 text-white rounded-md"
                        >
                          <span className="hidden md:block">Visit</span>
                          <Image
                            className="h-3.5"
                            src={assets.redirect_icon}
                            alt="redirect_icon"
                          />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          disabled={deletingId === product._id}
                          className="flex items-center gap-1 px-1.5 md:px-2.5 py-2 bg-red-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {deletingId === product._id ? (
                            <div className="flex items-center gap-1">
                              <div className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            </div>
                          ) : (
                            <TrashIcon className="size-5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 gap-4 border-t w-full">
                <HandbagIcon className="size-10 stroke-1" />
                <p className="text-gray-700">No products found.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
