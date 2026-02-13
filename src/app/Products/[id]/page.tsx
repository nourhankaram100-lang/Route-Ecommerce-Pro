"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getProductDetails } from '../../_lib/getProducts';
import { useCart } from '../../_context/CartContext'; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      getProductDetails(id as string).then((data) => {
        setProduct(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-2xl animate-pulse text-blue-600">Loading...</div>;
  if (!product) return <div className="text-center py-20 font-bold">Product not found!</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            className="rounded-2xl"
          >
            {product.images?.map((img: string, index: number) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center items-center bg-gray-50 rounded-2xl">
                    <img 
                    src={img} 
                    alt={`${product.title} - ${index}`} 
                    className="w-full h-[300px] md:h-[500px] object-contain transition-transform duration-500 hover:scale-105" 
                    />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

    
        <div className="space-y-6 sticky top-24">
          <div className="space-y-2">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm bg-blue-50 px-3 py-1 rounded-lg">
              {product.category?.name}
            </span>
            <h1 className="text-4xl font-black text-slate-900 leading-tight italic">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="text-yellow-500 flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
              ⭐ {product.ratingsAverage}
            </div>
            <span className="text-gray-400 border-l pl-4">{product.ratingsQuantity} Reviews</span>
            <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                {product.quantity > 0 ? '✓ Available' : 'Out of Stock'}
            </span>
          </div>

          <p className="text-gray-500 leading-relaxed text-lg italic border-l-4 border-blue-100 pl-4">
            {product.description}
          </p>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] flex items-center justify-between shadow-2xl">
            <div>
              <p className="text-slate-400 text-xs uppercase font-bold mb-1 tracking-widest">Price</p>
              <span className="text-4xl font-black italic">
                {product.price} <small className="text-sm font-normal">EGP</small>
              </span>
            </div>
            
     
            <button 
              onClick={() => addToCart(product)} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-900/40 transition-all active:scale-90 flex items-center gap-3"
            >
              Add to Cart 🛒
            </button>
          </div>
          
          <div className="pt-4 flex gap-4">
             <div className="flex-1 p-5 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-4 group transition-colors hover:bg-white hover:border-blue-200">
                <img src={product.brand?.image} className="h-10 w-10 object-contain grayscale group-hover:grayscale-0 transition-all" alt="" />
                <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Brand</p>
                    <p className="font-bold text-slate-700">{product.brand?.name}</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}