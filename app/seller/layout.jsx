"use client";
import Footer from "@/components/seller/Footer";
import Navbar from "@/components/seller/Navbar";
import Sidebar from "@/components/seller/Sidebar";
import { useAppContext } from "@/context/AppContext";
import React from "react";
import { useRouter } from "next/navigation";

const Layout = ({ children }) => {
  // const { isSeller } = useAppContext();
  // const router = useRouter();

  // if (!isSeller) {
  //   router.push("/");
  //   return null;
  // }

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex w-full grow overflow-auto">
        <Sidebar />
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
