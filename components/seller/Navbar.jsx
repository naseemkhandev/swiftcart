import { useAppContext } from "@/context/AppContext";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

const Navbar = () => {
  const { user } = useAppContext();

  return (
    <div className="flex items-center px-4 md:px-8 py-3 justify-between border-b">
      <Link href="/" className="cursor-pointer">
        <h2 className="font-semibold text-2xl select-none">
          <span className="text-emerald-600">Swift</span>Cart
        </h2>
      </Link>

      <UserButton />
    </div>
  );
};

export default Navbar;
