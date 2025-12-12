import { HeadsetIcon, ShieldCheckIcon, VerifiedIcon } from "lucide-react";

const WhyChooseUs = () => {
  return (
    <div className="flex-[1] w-full flex flex-col lg:flex-row items-center justify-center">
      <div className="px-5 py-12 md:px-12">
        <VerifiedIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
        <h2 className="text-lg font-semibold text-center">
          Easy Exchange Policy
        </h2>
        <p className="text-base text-center mt-2">
          We offer hassle free exchange policy
        </p>
      </div>

      <div className="p-10">
        <ShieldCheckIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />

        <h2 className="text-lg font-semibold text-center">
          7 Days Return Policy
        </h2>
        <p className="text-base text-center mt-2">
          We provide 7 days free return policy
        </p>
      </div>

      <div className=" p-12">
        <HeadsetIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
        <h2 className="text-lg font-semibold text-center">
          Best customer support
        </h2>
        <p className="text-base text-center mt-2">
          We provide 24/7 customer support
        </p>
      </div>
    </div>
  );
};

export default WhyChooseUs;
