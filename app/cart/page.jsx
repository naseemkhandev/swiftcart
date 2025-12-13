"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CartSkeleton from "@/components/skeleton/CartSkeleton";
import { useAppContext } from "@/context/AppContext";
import { HandbagIcon, MinusIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Cart = () => {
  const {
    products,
    loading: productsLoading,
    router,
    cartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
  } = useAppContext();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productsLoading && products) {
      setLoading(false);
    }
  }, [products, productsLoading]);

  return (
    <>
      <Navbar />
      {loading ? (
        <CartSkeleton />
      ) : (
        <div className="flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-32 pt-14 mb-20">
          {getCartCount() === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4 w-full">
              <HandbagIcon className="w-20 h-20 stroke-1" />
              <h2 className="text-2xl font-medium text-gray-700">
                Your cart is empty
              </h2>
              <p className="text-gray-500 text-center max-w-md">
                Looks like you haven't added anything to your cart yet. Start
                shopping to fill it up!
              </p>
              <Link
                href="/all-products"
                className="mt-4 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col w-full">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-8 border-b pb-6">
                  <p className="text-2xl md:text-3xl text-gray-500">
                    Your{" "}
                    <span className="font-medium text-emerald-600">Cart</span>
                  </p>
                  <p className="text-lg md:text-xl text-gray-500/80">
                    {getCartCount()} Items
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full table-auto">
                    <thead className="text-left border-b">
                      <tr>
                        <th className="text-nowrap pb-6 text-gray-600 font-medium">
                          Product Details
                        </th>
                        <th className="pb-6 md:px-4 px-1 text-gray-600 font-medium">
                          Price
                        </th>
                        <th className="pb-6 md:px-4 px-1 text-gray-600 font-medium">
                          Quantity
                        </th>
                        <th className="pb-6 text-right text-gray-600 font-medium">
                          Subtotal
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(cartItems).map((itemId) => {
                        const product = products.find(
                          (product) => product._id === itemId
                        );

                        if (!product || cartItems[itemId] <= 0) return null;

                        return (
                          <tr key={itemId} className="border-b">
                            <td className="flex items-center gap-4 py-4">
                              <div>
                                <div className="rounded-lg overflow-hidden bg-gray-500/10 p-2">
                                  <Image
                                    src={product.image[0]}
                                    alt={product.name}
                                    className="w-16 h-auto object-cover mix-blend-multiply"
                                    width={1280}
                                    height={720}
                                  />
                                </div>
                                <button
                                  className="md:hidden text-xs text-emerald-600 mt-1"
                                  onClick={() =>
                                    updateCartQuantity(product._id, 0)
                                  }
                                >
                                  Remove
                                </button>
                              </div>
                              <div className="text-sm hidden md:block">
                                <p className="text-gray-800">{product.name}</p>
                                <button
                                  className="text-xs text-emerald-600 mt-1"
                                  onClick={() =>
                                    updateCartQuantity(product._id, 0)
                                  }
                                >
                                  Remove
                                </button>
                              </div>
                            </td>
                            <td className="py-4 md:px-4 px-1 text-gray-600">
                              ${product?.offerPrice}
                            </td>
                            <td className="py-4 md:px-4 px-1">
                              <div className="flex items-center md:gap-2 gap-1">
                                <button
                                  onClick={() =>
                                    updateCartQuantity(
                                      product._id,
                                      cartItems[itemId] - 1
                                    )
                                  }
                                >
                                  <MinusIcon className="size-4" />
                                </button>
                                <input
                                  onChange={(e) =>
                                    updateCartQuantity(
                                      product._id,
                                      Number(e.target.value)
                                    )
                                  }
                                  type="number"
                                  value={cartItems[itemId]}
                                  className="w-8 border text-center appearance-none"
                                ></input>
                                <button onClick={() => addToCart(product._id)}>
                                  <PlusIcon className="size-4" />
                                </button>
                              </div>
                            </td>
                            <td className="py-4 text-right text-gray-600">
                              $
                              {(
                                product?.offerPrice * cartItems[itemId]
                              ).toFixed(2)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              {getCartCount() > 0 && (
                <div className="text-base max-w-lg ml-auto w-full mt-10">
                  <h2 className="text-2xl font-medium text-gray-700 mb-6">
                    Order Summary
                  </h2>

                  <div className="flex justify-between items-center py-2.5 border-b">
                    <h3 className="">Subtotal</h3>
                    <p className="font-semibold">${getCartAmount()}</p>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b">
                    <h3 className="">Shipping Fee</h3>
                    <p className="font-semibold text-emerald-600">Free</p>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b">
                    <h3 className="">Tax (2%)</h3>
                    <p className="font-semibold">
                      ${Math.floor(getCartAmount() * 0.02)}
                    </p>
                  </div>

                  <div className="flex justify-between items-center py-2.5 text-lg">
                    <h3 className="font-semibold">Total</h3>
                    <p className="font-semibold">
                      ${getCartAmount() + Math.floor(getCartAmount() * 0.02)}
                    </p>
                  </div>

                  <Link href={"/checkout"}>
                    <button className="py-3.5 px-10 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm md:text-base uppercase disabled:cursor-not-allowed disabled:opacity-70 disabled:bg-gray-400 flex items-center justify-center cursor-pointer transition-colors mt-4 font-medium">
                      Proceed to checkout
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      )}
      <Footer />
    </>
  );
};

export default Cart;
