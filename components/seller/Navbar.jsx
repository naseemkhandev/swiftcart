import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex items-center px-4 md:px-8 py-3 justify-between border-b">
      <Link href="/" className="cursor-pointer">
        <h2 className="font-semibold text-2xl select-none">
          <span className="text-emerald-600">Swift</span>Cart
        </h2>
      </Link>
      <button className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm">
        Logout
      </button>
    </div>
  );
};

export default Navbar;
