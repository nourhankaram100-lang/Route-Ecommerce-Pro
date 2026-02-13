"use client";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "./CartContext";

const WishlistContext = createContext<any>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const { userToken } = useCart();

  async function getWishlist() {
    const token = localStorage.getItem("userToken");
    if (!token) return;

    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        { headers: { token } },
      );
      if (data.status === "success") {
        const ids = data.data.map((item: any) => item._id);
        setWishlistIds(ids);
        return data.data;
      }
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  }

  async function addToWishlist(productId: string) {
    setWishlistIds((prev) => [...prev, productId]);

    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        { productId },
        { headers: { token: localStorage.getItem("userToken") } },
      );

      if (data.status === "success") {
        toast.success(data.message, { icon: "❤️" });

        setWishlistIds(data.data);
      }
    } catch (error) {
      setWishlistIds((prev) => prev.filter((id) => id !== productId));
      toast.error("Could not add to wishlist");
    }
  }

  async function removeFromWishlist(productId: string) {
    const previousIds = [...wishlistIds];
    setWishlistIds((prev) => prev.filter((id) => id !== productId));

    try {
      const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
        { headers: { token: localStorage.getItem("userToken") } },
      );

      if (data.status === "success") {
        toast.success("Removed from wishlist");
        setWishlistIds(data.data);
      }
    } catch (error) {
      setWishlistIds(previousIds);
      toast.error("Failed to remove item");
    }
  }

  useEffect(() => {
    if (userToken) {
      getWishlist();
    } else {
      setWishlistIds([]);
    }
  }, [userToken]);

  return (
    <WishlistContext.Provider
      value={{ wishlistIds, addToWishlist, removeFromWishlist, getWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
