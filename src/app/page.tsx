"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  ShoppingBag,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "./_context/CartContext";
import Products from "./Products/page";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectCreative } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

export default function Home() {
  const router = useRouter();
  const { userToken } = useCart();
  const [userName, setUserName] = useState("");

  const slides = [
    {
      title: "Smart Tech",
      subtitle: "Collection",
      desc: "Upgrade your lifestyle with the latest gadgets.",
      img: "/tech.jpg",
      accent: "from-blue-400 to-cyan-300",
    },
    {
      title: "Urban Fashion",
      subtitle: "New Look",
      desc: "Define your style with our exclusive arrivals.",
      img: "/fashion.jpg",
      accent: "from-pink-400 to-rose-300",
    },
    {
      title: "Modern Home",
      subtitle: "Smart Life",
      desc: "Transform your space with minimalist essentials.",
      img: "/home.jpg",
      accent: "from-amber-400 to-orange-300",
    },
  ];

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("userName");
      if (userToken && savedName) {
        setUserName(savedName);
      } else {
        setUserName("");
      }
    }
  }, [userToken]);

  return (

    <div className="min-h-screen bg-transparent transition-colors duration-500">
      

      <section className="py-8 md:py-12 bg-slate-50 dark:bg-[#0a0c10] transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Swiper
            grabCursor={true}
            effect={"creative"}
            creativeEffect={{
              prev: { shadow: true, translate: [0, 0, -400] },
              next: { translate: ["100%", 0, 0] },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination, EffectCreative]}
            className="rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl dark:shadow-none"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-[500px] md:h-[600px] w-full flex items-center overflow-hidden">
                  <img
                    src={slide.img}
                    className="absolute inset-0 w-full h-full object-cover"
                    alt={slide.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
                  <div className="relative z-10 px-8 md:px-16 w-full md:w-2/3 flex flex-col gap-5">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 w-fit px-4 py-1.5 rounded-full">
                      <Sparkles size={14} className="text-blue-400" />
                      <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">
                        {userToken && userName
                          ? `Welcome back, ${userName}`
                          : "New Season Arrival"}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black text-white italic leading-[1.1] tracking-tighter">
                      {slide.title} <br />
                      <span className={`text-transparent bg-clip-text bg-gradient-to-r ${slide.accent}`}>
                        {slide.subtitle}
                      </span>
                    </h1>
                    <p className="text-gray-300 text-sm md:text-lg font-medium max-w-md">
                      {slide.desc}
                    </p>
                    <div className="flex gap-4 mt-2">
                      <button onClick={() => router.push("/Products")} className="bg-white text-slate-900 px-7 md:px-9 py-3.5 md:py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-2">
                        Shop Now <ShoppingBag size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

    
      <section className="py-10 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Fast Shipping", icon: <Truck size={28} className="text-blue-600" />, sub: "Under 24h" },
          { label: "Secure Payment", icon: <ShieldCheck size={28} className="text-green-600" />, sub: "100% Safe" },
          { label: "Free Returns", icon: <RotateCcw size={28} className="text-orange-600" />, sub: "30 Days" },
          { label: "24/7 Support", icon: <Headphones size={28} className="text-purple-600" />, sub: "Online" },
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-[2rem] bg-white dark:bg-[#111827] border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center gap-3 hover:shadow-xl transition-all duration-500 group">
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-all duration-500">
              {item.icon}
            </div>
            <h4 className="font-black text-[11px] uppercase tracking-wider text-slate-900 dark:text-white">
              {item.label}
            </h4>
            <p className="text-[10px] text-gray-400 font-bold">{item.sub}</p>
          </div>
        ))}
      </section>


      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-black italic text-slate-900 dark:text-white tracking-tighter">
              New <span className="text-blue-600 text-4xl">.</span> Arrivals
            </h2>
            <div className="h-1.5 w-12 bg-blue-600 rounded-full mt-2"></div>
          </div>
          <Link href="/Products" className="text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all">
            Explore All <ArrowRight size={16} />
          </Link>
        </div>
        <Products />
      </section>
    </div>
  );
}