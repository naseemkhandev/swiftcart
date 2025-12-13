"use client";
import { CheckCircle2Icon } from "lucide-react";
import Image from "next/image";

const PaymentCard = ({
  type,
  name,
  lastFour,
  image,
  formData,
  setFormData,
  disabled = false,
}) => (
  <div
    onClick={() => {
      if (!disabled) {
        setFormData((prev) => ({
          ...prev,
          paymentMethod: type,
        }));
      }
    }}
    className={`flex items-center border rounded-xl p-4 transition-all ${
      disabled
        ? "opacity-50 cursor-not-allowed"
        : "hover:bg-emerald-50 hover:border-emerald-500 cursor-pointer"
    } ${
      formData?.paymentMethod === type && !disabled
        ? "border-emerald-500 bg-emerald-50"
        : ""
    }`}
  >
    {image && (
      <div className="w-12 aspect-square flex items-center justify-center rounded mr-4">
        <Image
          src={image}
          alt={type}
          width={48}
          height={48}
          className="w-full h-full object-contain"
        />
      </div>
    )}

    <div className="flex-grow">
      <h3 className="text-base font-medium">{name}</h3>

      {lastFour && (
        <p className="text-gray-600 text-sm font-light mt-1">**** {lastFour}</p>
      )}
    </div>

    {formData?.paymentMethod === type && !disabled && (
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
          Selected
        </span>
        <CheckCircle2Icon className="fill-emerald-600 size-6 stroke-emerald-50" />
      </div>
    )}
  </div>
);

export default PaymentCard;
