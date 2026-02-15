"use client";
import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session }: any = useSession();
  const [cartCount, setCartCount] = useState(0);
  const [cartId, setCartId] = useState<string | null>(null);
  const [userToken, setUserToken] = useState<string | null>(null);
  
  const isFetching = useRef(false);

  const syncCount = (data: any) => {
    if (data && data.status === "success") {
      const id = data.cartId || data.data?._id || data.data?.cartOwner;
      setCartId(id || null);

      if (data.data?.products) {
        const totalPieces = data.data.products.reduce(
          (total: number, item: any) => total + item.count,
          0,
        );
        setCartCount(totalPieces);
      } else {
        setCartCount(data.numOfCartItems || 0);
      }
    }
  };

  useEffect(() => {
    const token = session?.token || localStorage.getItem("userToken");
    
    if (token && token !== "null" && token !== "undefined") {
      setUserToken(token);

      setTimeout(() => {
        getCartItems(token);
      }, 500);
    }
  }, [session]);

  async function getCartItems(tokenOverride?: string) {
    const token = tokenOverride || localStorage.getItem("userToken") || userToken;
    
    if (!token || token === "null" || token === "undefined" || isFetching.current) return null;

    isFetching.current = true; 
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { headers: { token } },
      );
      syncCount(data);
      return data;
    } catch (error: any) {
    
      if (error.response?.status === 404) {
        setCartCount(0);
      }
      return null;
    } finally {
      isFetching.current = false;
    }
  }

  async function addToCart(productId: string) {
    const token = localStorage.getItem("userToken");
    
    if (!token || token === "undefined" || token === "null" || token === "") {
      localStorage.removeItem("userToken");
      toast.error("Please login first! 👋");
      window.location.href = "/Login";
      return null;
    }

    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token } },
      );
      
      syncCount(data);
      
      setTimeout(() => getCartItems(token), 1000);

      toast.success(data.message || "Product added successfully! 🛒");
      return data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        localStorage.removeItem("userToken");
        window.location.href = "/Login";
      }
      toast.error("Failed to add product");
      return null;
    }
  }

  async function removeFromCart(productId: string) {
    const token = localStorage.getItem("userToken");
    if (!token) return null;
    try {
      const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { headers: { token } },
      );
      syncCount(data);
 
      setTimeout(() => getCartItems(token), 500);
      return data;
    } catch (error) { return null; }
  }

  async function updateItemQuantity(productId: string, count: number) {
    const token = localStorage.getItem("userToken");
    if (!token || count < 1) return null;
    try {
      const { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count },
        { headers: { token } },
      );
      syncCount(data);
      return data;
    } catch (error) { return null; }
  }

  async function clearCart() {
    const token = localStorage.getItem("userToken");
    if (!token) return null;
    try {
      const { data } = await axios.delete(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { headers: { token } },
      );
      setCartCount(0);
      setCartId(null);
      return data;
    } catch (error) {
      setCartCount(0);
      setCartId(null);
      return null;
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartCount, cartId, userToken, setUserToken,
        setCartCount, setCartId, addToCart, getCartItems,
        removeFromCart, updateItemQuantity, clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}