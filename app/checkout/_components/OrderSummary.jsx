"use client";
import Title from "@/components/Title";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";

const OrderSummary = () => {
  const { products, cartItems, loading, getCartAmount } = useAppContext();

  const cartProducts =
    products?.filter((product) => cartItems[product._id] > 0) || [];

  return (
    <div className="flex flex-col gap-5 w-full whitespace-nowrap select-none flex-grow h-full">
      <Title
        text1="Order"
        text2="Summary"
        desc="Review your order before proceeding to payment"
        className="!text-left"
      />

      <div className="flex flex-col justify-between gap-5 mt-3 xl:mt-5 flex-grow h-full overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : (
          <div className="w-full flex-grow overflow-auto h-full space-y-4">
            {cartProducts.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                Your cart is empty
              </div>
            ) : (
              cartProducts.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <div className="rounded-lg overflow-hidden bg-gray-100 p-2">
                    <Image
                      src={product.image[0]}
                      alt={product.name}
                      className="md:size-20 size-16 object-cover mix-blend-multiply"
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800 line-clamp-1 whitespace-pre-wrap overflow-hidden truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Qty: {cartItems[product._id]}
                    </p>
                    <p className="text-sm font-medium text-emerald-600">
                      ${product?.offerPrice} x {cartItems[product._id]} = $
                      {(product?.offerPrice * cartItems[product._id]).toFixed(
                        2
                      )}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <div className="text-base max-lg:hidden">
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
          <p className="font-semibold">${Math.floor(getCartAmount() * 0.02)}</p>
        </div>

        <div className="flex justify-between items-center py-2.5 text-lg">
          <h3 className="font-semibold">Total</h3>
          <p className="font-semibold">
            ${getCartAmount() + Math.floor(getCartAmount() * 0.02)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
