"use client";
import { assets } from "@/assets/assets";
import Title from "@/components/Title";
import { useAppContext } from "@/context/AppContext";
import { Loader2, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import PaymentCard from "./PaymentCard";
import axios from "axios";

const PaymentDetails = () => {
  const { cartItems, getCartAmount, getToken, user } = useAppContext();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(true);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [saveAddress, setSaveAddress] = useState(false);
  const [savedAddressData, setSavedAddressData] = useState(null);
  const initialState = {
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.primaryEmailAddress?.emailAddress || "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    phone: "",
    paymentMethod: "COD",
  };
  const [formData, setFormData] = useState(initialState);

  // Check if current form data matches saved address
  const isAddressSame = () => {
    if (!savedAddressData) return false;

    return (
      formData.firstName === savedAddressData.firstName &&
      formData.lastName === savedAddressData.lastName &&
      formData.email === savedAddressData.email &&
      formData.street === savedAddressData.street &&
      formData.city === savedAddressData.city &&
      formData.state === savedAddressData.state &&
      formData.zipcode === savedAddressData.zipcode &&
      formData.phone === savedAddressData.phone
    );
  };

  // Fetch saved address on component mount
  useEffect(() => {
    fetchSavedAddress();
  }, []);

  const fetchSavedAddress = async () => {
    if (!user) {
      toast.error("Please login to continue.");
      setIsLoadingAddress(false);
      return;
    }

    try {
      const token = await getToken();
      const { data } = await axios.get("/api/user/get-address", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success && data.addresses && data.addresses.length > 0) {
        // Get the most recent address
        const savedAddress = data.addresses[data.addresses.length - 1];
        const addressData = {
          firstName: savedAddress.firstName || "",
          lastName: savedAddress.lastName || "",
          email: savedAddress.email || "",
          street: savedAddress.street || "",
          city: savedAddress.city || "",
          state: savedAddress.state || "",
          zipcode: savedAddress.zipcode || "",
          phone: savedAddress.phone || "",
        };

        setSavedAddressData(addressData);
        setFormData({
          ...addressData,
          paymentMethod: "COD",
        });
        setSaveAddress(true);
      }
    } catch (error) {
      console.error("Error fetching address:", error);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
      if (!formData[field]) {
        toast.error("Please fill all the fields.");
        return false;
      }
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;
    if (!user) {
      toast.error("Please login to continue.");
      setIsLoadingAddress(false);
      return;
    }

    if (
      Object.keys(cartItems).filter((key) => cartItems[key] > 0).length === 0
    ) {
      toast.error("Your cart is empty");
      return;
    }

    setIsPlacingOrder(true);
    const loading = toast.loading("Placing your order...");

    try {
      const token = await getToken();

      // Prepare address data
      const addressData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipcode: formData.zipcode,
        phone: formData.phone,
      };

      // Prepare order items
      const orderItems = Object.keys(cartItems)
        .filter((key) => cartItems[key] > 0)
        .map((productId) => ({
          product: productId,
          quantity: cartItems[productId],
        }));

      if (formData.paymentMethod === "COD") {
        // Handle Cash on Delivery
        const { data } = await axios.post(
          "/api/order/create",
          {
            address: addressData,
            items: orderItems,
            paymentMethod: "COD",
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.success) {
          toast.success("Order placed successfully!");
          // Redirect to order placed page
          window.location.href = "/order-placed";
        } else {
          toast.error(data.message || "Failed to place order");
        }
      } else if (formData.paymentMethod === "stripe") {
        try {
          const { data } = await axios.post(
            "/api/order/stripe",
            {
              address: addressData,
              items: orderItems,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (data.success) {
            toast.success("Redirecting to Stripe...");
            // Redirect to Stripe checkout
            window.location.href = data.sessionUrl;
          } else {
            toast.error(data.message || "Failed to initiate Stripe payment");
          }
        } catch (error) {
          toast.error(error.message || "Stripe payment failed");
        }
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error(error.message || "Failed to place order");
    } finally {
      setIsPlacingOrder(false);
      toast.dismiss(loading);
    }
  };

  const handleAddAddress = async () => {
    if (!validateForm()) return;

    setIsSavingAddress(true);
    const loading = toast.loading("Saving address...");
    try {
      const token = await getToken();

      const addressData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipcode: formData.zipcode,
        phone: formData.phone,
      };

      const { data } = await axios.post(
        "/api/user/add-address",
        { address: addressData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Address saved successfully!");
        // Update saved address data to match current form
        setSavedAddressData(addressData);
      } else {
        toast.error(data.message || "Failed to save address");
        setSaveAddress(false);
      }
    } catch (error) {
      toast.error(error.message || "Error saving address");
      setSaveAddress(false);
    } finally {
      setIsSavingAddress(false);
      toast.dismiss(loading);
    }
  };

  if (isLoadingAddress) {
    return (
      <div className="w-full flex-grow flex flex-col gap-2 md:gap-3 h-full lg:border-l lg:pl-10 lg:mt-0">
        <Title
          text1="Payment"
          text2="Details"
          desc="Fill in your payment details to complete the order process."
          className="!text-left"
        />
        <div className="bg-white rounded-lg flex-grow flex items-center justify-center">
          <Loader2 className="size-8 animate-spin text-emerald-600" />
        </div>
      </div>
    );
  }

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
              value={formData.firstName}
              onChange={handleInputChange}
              disabled={isSavingAddress || isPlacingOrder}
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
              value={formData.lastName}
              onChange={handleInputChange}
              disabled={isSavingAddress || isPlacingOrder}
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
            value={formData.email}
            onChange={handleInputChange}
            disabled={isSavingAddress || isPlacingOrder}
            className="border border-gray-300 p-3 outline-none w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
            value={formData.street}
            onChange={handleInputChange}
            disabled={isSavingAddress || isPlacingOrder}
            className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
              value={formData.city}
              onChange={handleInputChange}
              disabled={isSavingAddress || isPlacingOrder}
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
              value={formData.state}
              onChange={handleInputChange}
              disabled={isSavingAddress || isPlacingOrder}
              className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
            value={formData.zipcode}
            onChange={handleInputChange}
            disabled={isSavingAddress || isPlacingOrder}
            className="border border-gray-300 p-3 outline-none capitalize w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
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
            value={formData.phone}
            onChange={handleInputChange}
            disabled={isSavingAddress || isPlacingOrder}
            className="border border-gray-300 p-3 outline-none w-full rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <label className="inline-flex items-center cursor-pointer select-none">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              checked={saveAddress}
              disabled={
                isSavingAddress ||
                isPlacingOrder ||
                (saveAddress && isAddressSame())
              }
              onChange={async (e) => {
                const isChecked = e.target.checked;
                setSaveAddress(isChecked);

                if (isChecked) {
                  await handleAddAddress();
                }
              }}
              className="form-checkbox h-5 w-5 text-emerald-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            />
            {isSavingAddress && (
              <Loader2 className="absolute -right-7 top-0 size-5 animate-spin text-emerald-600" />
            )}
          </div>
          <span className="ml-2 text-sm 2xl:text-base text-gray-600">
            Save this address for future orders
            {isSavingAddress && (
              <span className="ml-1 text-emerald-600">(Saving...)</span>
            )}
            {saveAddress && isAddressSame() && !isSavingAddress && (
              <span className="ml-1 text-gray-500">(Already saved)</span>
            )}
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
