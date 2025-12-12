"use client";
import Footer from "@/components/seller/Footer";
import Navbar from "@/components/seller/Navbar";
import Sidebar from "@/components/seller/Sidebar";
import React from "react";

const Layout = ({ children }) => {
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
