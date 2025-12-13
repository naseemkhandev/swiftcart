import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-col md:flex-row items-start justify-center px-6 md:px-16 lg:px-32 gap-10 py-14 border-b border-gray-200/70 text-gray-500">
        <div className="w-4/5">
          <Link href="/" className="cursor-pointer">
            <h2 className="font-semibold text-2xl select-none">
              <span className="text-emerald-600">Swift</span>Cart
            </h2>
          </Link>
          <p className="mt-6 text-sm">
            SwiftCart is your go-to e-commerce platform for a seamless shopping
            experience. Discover a wide range of products, enjoy secure
            transactions, and benefit from fast delivery. Trust SwiftCart to
            meet all your shopping needs with ease and convenience.
          </p>
        </div>

        <div className="w-1/2 flex items-center justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-5">Company</h2>
            <ul className="text-sm space-y-2">
              <li>
                <a className="hover:underline transition" href="/">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="/about">
                  About us
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="/contact">
                  Contact us
                </a>
              </li>
              <li>
                <a
                  className="hover:underline transition"
                  href="/privacy-policy"
                >
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-1/2 flex items-start justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-5">Get in touch</h2>
            <div className="text-sm space-y-2 flex flex-col mb-3">
              <Link href={"tel:+92 3444170400"} target="_blank">
                +92 3444170400
              </Link>
              <Link href="mailto:devnaseemkhan@gmail.com" target="_blank">
                devnaseemkhan@gmail.com
              </Link>
            </div>
            <SocialLinks />
          </div>
        </div>
      </div>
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
    </footer>
  );
};

export default Footer;
