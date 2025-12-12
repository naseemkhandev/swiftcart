"use client";
import { BagIcon, BoxIcon, CartIcon, HomeIcon } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";
import { useClerk, UserButton } from "@clerk/nextjs";
import { HandbagIcon } from "lucide-react";
import { TextAlignJustify } from "lucide-react";
import { UserRoundIcon, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const { isSeller, router, user } = useAppContext();
  const { openSignIn } = useClerk();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-4 border-b border-gray-200/60 text-gray-700">
      <Link href="/" className="cursor-pointer">
        <h2 className="font-semibold text-2xl select-none">
          <span className="text-emerald-600">Swift</span>Cart
        </h2>
      </Link>
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="hover:text-emerald-600 transition">
          Home
        </Link>
        <Link
          href="/all-products"
          className="hover:text-emerald-600 transition"
        >
          Shop
        </Link>
        <Link href="/about" className="hover:text-emerald-600 transition">
          About Us
        </Link>
        <Link href="/contact" className="hover:text-emerald-600 transition">
          Contact
        </Link>

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      <ul className="hidden md:flex items-center gap-4 ">
        {user ? (
          <>
            <Link href="/cart" className="hover:text-emerald-600 transition">
              <HandbagIcon className="stroke-[1.5px] size-5 cursor-pointer mr-1" />
            </Link>
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="Home"
                  labelIcon={<HomeIcon />}
                  onClick={() => router.push("/")}
                />
                <UserButton.Action
                  label="Products"
                  labelIcon={<BoxIcon />}
                  onClick={() => router.push("/all-products")}
                />
                <UserButton.Action
                  label="Cart"
                  labelIcon={<CartIcon />}
                  onClick={() => router.push("/cart")}
                />
                <UserButton.Action
                  label="My Orders"
                  labelIcon={<BagIcon />}
                  onClick={() => router.push("/my-orders")}
                />
              </UserButton.MenuItems>
            </UserButton>
          </>
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 hover:text-emerald-600 transition"
          >
            <UserRoundIcon className="size-5" />
            Account
          </button>
        )}
      </ul>

      {/* mobile navbar */}
      <div className="flex items-center md:hidden gap-3">
        {user ? (
          <>
            <UserButton />
          </>
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 hover:text-emerald-600 transition"
          >
            <UserRoundIcon className="size-5" />
          </button>
        )}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 hover:bg-gray-100 rounded-full transition cursor-pointer"
        >
          {isMenuOpen ? (
            <X className="size-5 cursor-pointer" />
          ) : (
            <TextAlignJustify className="size-5 cursor-pointer" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-[73px] left-0 right-0 bg-white border-b border-gray-200 shadow-lg md:hidden z-50">
          <div className="flex flex-col px-6 pb-4 pt-2 gap-1">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-emerald-600 transition py-2"
            >
              Home
            </Link>
            <Link
              href="/all-products"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-emerald-600 transition py-2"
            >
              Shop
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-emerald-600 transition py-2"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-emerald-600 transition py-2"
            >
              Contact
            </Link>
            {user && (
              <>
                <Link
                  href="/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-emerald-600 transition py-2"
                >
                  Cart
                </Link>
                <Link
                  href="/my-orders"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-emerald-600 transition py-2"
                >
                  My Orders
                </Link>
              </>
            )}
            {isSeller && (
              <button
                onClick={() => {
                  router.push("/seller");
                  setIsMenuOpen(false);
                }}
                className="text-sm border px-4 py-2 rounded-full hover:bg-gray-50 transition text-left"
              >
                Seller Dashboard
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
