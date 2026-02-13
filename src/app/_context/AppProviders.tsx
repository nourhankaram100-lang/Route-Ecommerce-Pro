"use client";
import { SessionProvider } from "next-auth/react";
import { CartProvider } from "./CartContext";
import { WishlistProvider } from "./WishlistContext"; // ضيفي ده
import { Toaster } from "react-hot-toast"; // ضيفي ده

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <WishlistProvider>
          <Toaster position="top-center" reverseOrder={false} />
          {children}
        </WishlistProvider>
      </CartProvider>
    </SessionProvider>
  );
}