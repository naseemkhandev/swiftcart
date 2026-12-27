import { Figtree } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";
import { Toaster } from "react-hot-toast";
import { ClerkProvider } from "@clerk/nextjs";
import ClerkAutofill from "@/components/ClerkAutofill";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  robots: { index: false },
  title: "SwiftCart - Naseem Khan",
  description:
    "An e-commerce platform built with Next.js, Tailwind CSS, and Clerk for authentication.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${figtree.className} antialiased text-gray-700`}>
          <Toaster />
          <ClerkAutofill />
          <AppContextProvider>{children}</AppContextProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
