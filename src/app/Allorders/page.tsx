"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingBag, CheckCircle2, Clock } from 'lucide-react';
import { useSession } from "next-auth/react";

export default function Allorders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { data: session } = useSession() as { data: any };

  useEffect(() => {
    setMounted(true);
  }, []);

  async function getUserOrders(id: string) {
    if (!id || id === "undefined" || id === "null") {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`
      );

      const finalOrders = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : [];

      setOrders(finalOrders);
    } catch (error) {
      console.error("Fetch Error:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    if (!mounted) return;

    const idFromSession = session?.user?.id;
    const idFromStorage = typeof window !== "undefined" ? localStorage.getItem("userOwner") : null;
    

    const finalId = idFromSession || idFromStorage;

    if (finalId && finalId !== "undefined" && finalId !== "null") {
      getUserOrders(finalId);
    } else {
      
      if (session === null || (session === undefined && idFromStorage === null)) {
         setLoading(false);
      }
    }
  }, [mounted, session, session?.user?.id]); 
  // -------------------------------------------

  if (!mounted) return null;

  if (loading)
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-slate-50">
        <div className="animate-bounce mb-4 text-blue-600">
          <ShoppingBag size={50} />
        </div>
        <div className="font-black italic text-2xl text-blue-600 animate-pulse">
          Fetching Your History...
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg">
            <ShoppingBag size={30} />
          </div>
          <h1 className="text-4xl font-black italic uppercase text-slate-900 tracking-tight">
            Order <span className="text-blue-600">History</span>
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="py-20 bg-white rounded-[3rem] shadow-sm border border-gray-100">
            <div className="flex justify-center mb-4 text-slate-200">
              <ShoppingBag size={80} />
            </div>
            <p className="text-gray-400 font-bold uppercase italic tracking-widest">
              No orders found for this account!
            </p>
          </div>
        ) : (
          <div className="space-y-8 text-left">
            {orders.map((order: any) => (
              <div
                key={order._id}
                className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 border border-white hover:border-blue-100 transition-all"
              >
                <div className="flex flex-wrap justify-between items-center mb-6 pb-6 border-b border-slate-50 gap-4">
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-1">
                      Order ID
                    </span>
                    <h2 className="text-sm font-bold text-slate-900 italic">
                      #{order._id.slice(-8).toUpperCase()}
                    </h2>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-right">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-1">
                        Status
                      </span>
                      <span
                        className={`${
                          order.isPaid
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        } px-4 py-1.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1`}
                      >
                        <CheckCircle2 size={12} />
                        {order.isPaid ? "Paid" : "Cash on Delivery"}
                      </span>
                    </div>

                    <div className="text-right border-l pl-4">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-1">
                        Total Price
                      </span>
                      <span className="text-lg font-black text-blue-600">
                        {order.totalOrderPrice}{" "}
                        <span className="text-[10px]">EGP</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {order.cartItems?.map((item: any) => (
                    <div key={item._id} className="group relative">
                      <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-2 text-center">
                        <img
                          src={item.product?.imageCover}
                          alt={item.product?.title}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <div className="mt-2 text-center">
                        <p className="text-[9px] font-bold text-slate-500 line-clamp-1 uppercase">
                          {item.product?.title}
                        </p>
                        <p className="text-[10px] font-black text-slate-900">
                          Qty: {item.count}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-2 text-slate-400">
                  <Clock size={14} />
                  <span className="text-[10px] font-bold uppercase italic">
                    Ordered on:{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}












