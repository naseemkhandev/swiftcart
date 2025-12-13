import Link from "next/link";
import SocialLinks from "../SocialLinks";

const Footer = () => {
  return (
    <div className="flex md:flex-row flex-col items-center justify-between text-left w-full px-10 border-t max-md:py-4">
      <div className="flex items-center md:gap-4 max-md:flex-col">
        <Link href="/" className="cursor-pointer">
          <h2 className="font-semibold text-2xl select-none">
            <span className="text-emerald-600">Swift</span>Cart
          </h2>
        </Link>
        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>
        <p className="py-2 md:py-7 text-center text-xs md:text-sm">
          Copyright 2025 ©{" "}
          <Link
            href="https://github.com/naseemkhandev"
            target="_blank"
            className="hover:text-emerald-600 hover:underline"
          >
            Naseem Khan
          </Link>{" "}
          All Right Reserved.
        </p>
      </div>
      <SocialLinks />
    </div>
  );
};

export default Footer;
