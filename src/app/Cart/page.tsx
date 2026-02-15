"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useCart } from "../_context/CartContext";
import { Plus, Minus, ShoppingCart, XCircle, Loader2, Trash2 } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function CartPage() {
  const {
    getCartItems,
    removeFromCart,
    updateItemQuantity,
    clearCart,
    setCartCount,
  } = useCart() as any;

  const [cartDetails, setCartDetails] = useState<any>(undefined);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadCart = useCallback(async () => {
    try {
    
      setTimeout(async () => {
        const response = await getCartItems();
        if (response && response.status === "success") {
          setCartDetails(response.data);
        } else if (response === null) {
         
          setCartDetails({ products: [] });
        }
      }, 300);
    } catch (error) {
      console.error("Cart loading error", error);
    }
  }, [getCartItems]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  async function handleUpdate(id: string, newCount: number) {
    if (newCount < 1) {
      handleRemove(id);
      return;
    }
    setUpdatingId(id);
    const response = await updateItemQuantity(id, newCount);
    if (response && response.status === "success") {
      setCartDetails(response.data);
    }
    setUpdatingId(null);
  }


  async function handleRemove(id: string) {
    const response = await removeFromCart(id);
    if (response && response.status === "success") {
      setCartDetails(response.data);
      if (typeof setCartCount === "function") {
        setCartCount(response.numOfCartItems || 0);
      }
      toast.error("Item removed");
      
   
      setTimeout(() => loadCart(), 1000);
    }
  }

  async function handleClear() {
    const result = await Swal.fire({
      title: "Empty Bag?",
      text: "Are you sure you want to remove all items?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#1e293b",
      confirmButtonText: "Yes, clear it!",
    });

    if (result.isConfirmed) {
      const response = await clearCart();
      if (response && (response.status === "success" || response.message === "success")) {
        setCartDetails({ products: [] }); 
        setCartCount(0);
        toast.success("Bag cleared successfully");
      }
    }
  }

  if (cartDetails === undefined) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#fcfcfd] dark:bg-slate-950 transition-colors">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-slate-200 dark:border-slate-800 border-t-blue-600 rounded-full animate-spin"></div>
          <ShoppingCart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-900 dark:text-blue-500" size={24} />
        </div>
        <h2 className="mt-6 text-2xl font-black italic text-slate-900 dark:text-white uppercase tracking-tighter animate-pulse">
          Updating <span className="text-blue-600">Your Bag...</span>
        </h2>
      </div>
    );
  }

  if (!cartDetails.products || cartDetails.products.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-6 bg-slate-50 dark:bg-slate-950">
        <ShoppingCart size={80} className="text-slate-200 dark:text-slate-800" />
        <h2 className="text-2xl font-black italic text-slate-900 dark:text-white uppercase">
          Your bag is empty
        </h2>
        <Link href="/" className="bg-slate-900 dark:bg-blue-600 text-white px-10 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 transition-all">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#05070a] py-16 px-4 md:px-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12 bg-white dark:bg-[#111827] p-8 rounded-[2.5rem] border border-slate-100 dark:border-white/10 shadow-sm">
          <h1 className="text-3xl md:text-4xl font-black italic text-slate-900 dark:text-white uppercase tracking-tighter">
            My <span className="text-blue-600">Bag</span>
          </h1>
          <button onClick={handleClear} className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-red-600 hover:text-white transition-all border border-red-100 dark:border-red-500/20">
            <Trash2 size={16} /> Clear Bag
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {cartDetails.products.map((item: any) => (
              <div
                key={item.product?._id}
                className="cart-item-container bg-white dark:bg-[#111827] p-6 rounded-[2.5rem] border border-slate-100 dark:border-white/10 flex flex-col sm:flex-row items-center gap-6 shadow-sm transition-all"
              >
                <div className="cart-item-image w-24 h-24 sm:w-32 sm:h-32 bg-slate-50 dark:bg-slate-800/50 rounded-[1.5rem] p-3 flex-shrink-0">
                  <img
                    src={item.product?.imageCover}
                    alt={item.product?.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="cart-item-info flex-1 text-center sm:text-left">
                  <h3 className="cart-item-title text-lg font-black text-slate-900 dark:text-white italic line-clamp-1 uppercase">
                    {item.product?.title}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-black text-2xl mt-1">
                    {item.price} <span className="text-sm">EGP</span>
                  </p>
                  <button
                    onClick={() => handleRemove(item.product?._id)}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 text-[10px] uppercase font-black mt-3 transition-colors flex items-center gap-1 mx-auto sm:mx-0"
                  >
                    <XCircle size={14} /> Remove Item
                  </button>
                </div>

                <div className="quantity-controls flex items-center gap-4 bg-slate-900 dark:bg-blue-600 text-white p-2 rounded-2xl shadow-lg">
                  <button
                    disabled={updatingId === item.product?._id}
                    onClick={() => handleUpdate(item.product?._id, item.count - 1)}
                    className="quantity-btn p-2 disabled:opacity-30 hover:bg-white/10 rounded-xl transition-all"
                  >
                    {updatingId === item.product?._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Minus size={16} />
                    )}
                  </button>
                  <span className="font-black text-lg w-6 text-center">
                    {item.count}
                  </span>
                  <button
                    disabled={updatingId === item.product?._id}
                    onClick={() => handleUpdate(item.product?._id, item.count + 1)}
                    className="quantity-btn p-2 disabled:opacity-30 hover:bg-white/10 rounded-xl transition-all"
                  >
                    {updatingId === item.product?._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Plus size={16} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="order-summary bg-slate-900 dark:bg-[#111827] text-white p-10 rounded-[3rem] sticky top-24 shadow-2xl border border-white/5">
              <h2 className="text-xl font-black italic mb-6 border-b border-slate-800 dark:border-white/10 pb-4 uppercase tracking-widest text-blue-400">
                Order Summary
              </h2>
              <div className="flex justify-between items-end mb-8">
                <span className="text-slate-400 font-black text-[10px] uppercase">
                  Total Amount
                </span>
                <p className="text-4xl font-black text-blue-400 italic leading-none">
                  {cartDetails.totalCartPrice}
                  <span className="text-xs text-white not-italic ml-1 font-normal">EGP</span>
                </p>
              </div>
              <Link
                href="/Checkout"
                className="checkout-btn w-full block text-center bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg active:scale-95"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}