"use client";
import { assets } from "@/assets/assets";
import Title from "@/components/Title";
import { useAppContext } from "@/context/AppContext";
import { Loader2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import PaymentCard from "./PaymentCard";
import axios from "axios";

const PaymentDetails = () => {
  const { cartItems, getCartAmount, getToken, router } = useAppContext();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    phone: "",
    paymentMethod: "COD",
  });

  const validateForm = () => {
    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "street",
      "city",
      "state",
      "zipcode",
      "phone",
    ];

    for (const field of requiredFields) {
      if (!formData.delivery.address[field]) {
        toast.error("Please fill all the fields.");
        return false;
      }
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    if (
      Object.keys(cartItems).filter((key) => cartItems[key] > 0).length === 0
    ) {
      toast.error("Your cart is empty");
      return;
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const token = await getToken();

      const { data } = await axios.post(
        "/api/user/add-address",
        { address },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Address Successfully Added");
        setAddress(initialAddressState);
        router.push("/cart");
      } else {
        toast.error(data.message || "Failed to add address");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full flex-grow flex flex-col gap-2 md:gap-3 h-full lg:border-l lg:pl-10 lg:mt-0">
      <Title
        text1="Payment"
        text2="Details"
        desc="Fill in your payment details to complete the order process."
        className="!text-left"
      />

      <div className="bg-white rounded-lg flex-grow flex flex-col gap-2 md:gap-3 xl:gap-5 mt-3 xl:mt-5 overflow-auto">
        <div className="grid xl:grid-cols-2 gap-2 md:gap-3 w-full">
          <div className="w-full">
            <label
              htmlFor="firstName"
              className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
            >
              First Name
            </label>

            <input
              type="text"
              placeholder="Enter your first name"
              name="firstName"
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
            />
          </div>

          <div className="w-full">
            <label
              htmlFor="lastName"
              className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
            >
              Last Name
            </label>

            <input
              type="text"
              placeholder="Enter your last name"
              name="lastName"
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
          >
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email address"
            name="email"
            className="border border-gray-300 p-3 outline-none w-full rounded"
          />
        </div>
        <div>
          <label
            htmlFor="street"
            className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
          >
            Street Address
          </label>

          <input
            type="text"
            placeholder="Enter your street address"
            name="street"
            className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
          />
        </div>

        <div className="grid xl:grid-cols-2 gap-2 md:gap-3 w-full">
          <div>
            <label
              htmlFor="city"
              className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
            >
              City
            </label>

            <input
              type="text"
              placeholder="Enter your city name"
              name="city"
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
            />
          </div>

          <div>
            <label
              htmlFor="state"
              className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
            >
              State
            </label>

            <input
              type="text"
              placeholder="Enter your state"
              name="state"
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="zipcode"
            className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
          >
            Zipcode
          </label>

          <input
            type="number"
            placeholder="Enter your zipcode"
            name="zipcode"
            className="border border-gray-300 p-3 outline-none capitalize w-full rounded"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm 2xl:text-base font-medium text-gray-600 mb-2 cursor-pointer select-none"
          >
            Phone
          </label>

          <input
            type="tel"
            placeholder="Enter your phone"
            name="phone"
            className="border border-gray-300 p-3 outline-none w-full rounded"
          />
        </div>

        <label
          className="inline-flex items-center cursor-pointer select-none"
          onClick={handleAddAddress}
        >
          <input
            type="checkbox"
            className="form-checkbox h-5 w-5 text-emerald-600"
          />
          <span className="ml-2 text-sm 2xl:text-base text-gray-600">
            Save this address for future orders
          </span>
        </label>

        <div>
          <p className="block text-base font-medium text-gray-600 mb-3 cursor-pointer select-none uppercase">
            Select Payment Method:
          </p>

          <div className="rounded-xl mb-5 flex flex-col gap-3">
            <PaymentCard
              type="COD"
              name="Cash on Delivery"
              image={assets.cod_icon}
              formData={formData}
              setFormData={setFormData}
            />

            <PaymentCard
              type="stripe"
              name="Stripe"
              lastFour="6767"
              image={assets.stripe_icon}
              formData={formData}
              setFormData={setFormData}
            />

            <div className="bg-emerald-500/10 rounded-xl p-4 flex items-center gap-2">
              <ShieldCheck className="text-white bg-emerald-500 p-2 w-10 h-10 rounded-full" />
              <p className="text-xs sm:text-sm md:text-base text-emerald-500 whitespace-normal">
                We use secure payment methods to protect your information.
              </p>
            </div>
          </div>
        </div>

        <div className="text-base lg:hidden">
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
        </div>
      </div>

      <button
        onClick={handlePlaceOrder}
        disabled={isPlacingOrder}
        className="py-3.5 px-10 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm md:text-base uppercase disabled:cursor-not-allowed disabled:opacity-70 disabled:bg-gray-400 flex items-center justify-center cursor-pointer transition-colors mt-4"
      >
        {isPlacingOrder ? (
          <>
            <Loader2 className="size-5 mr-2 animate-spin" />
            Placing order...
          </>
        ) : (
          "PAY $" + (getCartAmount() + Math.floor(getCartAmount() * 0.02))
        )}
      </button>
    </div>
  );
};

export default PaymentDetails;
