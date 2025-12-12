import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-10 border-t">
      <div className="flex items-center gap-4">
        <Link href="/" className="cursor-pointer">
          <h2 className="font-semibold text-2xl select-none">
            <span className="text-emerald-600">Swift</span>Cart
          </h2>
        </Link>
        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>
        <p className="py-7 text-center text-xs md:text-sm">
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
      <div className="flex items-center gap-3">
        <a href="#">
          <Image src={assets.facebook_icon} alt="facebook_icon" />
        </a>
        <a href="#">
          <Image src={assets.twitter_icon} alt="twitter_icon" />
        </a>
        <a href="#">
          <Image src={assets.instagram_icon} alt="instagram_icon" />
        </a>
      </div>
    </div>
  );
};

export default Footer;
