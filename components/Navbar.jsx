"use client";
import { BagIcon, BoxIcon, CartIcon } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";
import { useClerk, UserButton } from "@clerk/nextjs";
import {
  HandbagIcon,
  Home,
  LayoutDashboard,
  TextAlignJustify,
  UserRoundIcon,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const { isSeller, router, user, cartItems } = useAppContext();
  const { openSignIn } = useClerk();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getCartCount = () => {
    return Object.values(cartItems).reduce(
      (total, quantity) => total + quantity,
      0
    );
  };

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
        <div className="relative w-fit">
          <p className="absolute bg-emerald-600 text-white text-[10px] px-1.5 py-0.5 rounded-full -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
            Only for showcase
          </p>
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        </div>
      </div>

      <ul className="hidden md:flex items-center gap-4 ">
        {user ? (
          <>
            <Link
              href="/cart"
              className="hover:text-emerald-600 transition relative"
            >
              <HandbagIcon className="stroke-[1.5px] size-5 cursor-pointer mr-1" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {getCartCount()}
                </span>
              )}
            </Link>
            <UserButton manageUserProfile={false}>
              <UserButton.MenuItems>
                {isSeller && (
                  <UserButton.Action
                    label="Dashboard"
                    labelIcon={
                      <LayoutDashboard className="size-5 stroke-[1.5px]" />
                    }
                    onClick={() => router.push("/seller")}
                  />
                )}
                <UserButton.Action
                  label="Home"
                  labelIcon={<Home className="size-5 stroke-[1.5px]" />}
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
        <div className="relative w-fit">
          <p className="absolute bg-emerald-600 text-white text-[6px] px-1.5 py-0.5 rounded-full -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
            Only for showcase
          </p>
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Dashboard
          </button>
        </div>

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
            {user && isSeller && (
              <Link
                href="/seller"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-emerald-600 transition py-2"
              >
                Dashboard
              </Link>
            )}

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
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
