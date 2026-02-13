"use client";
import React, { useEffect, useState } from 'react';
import { getAllCategories } from '../_lib/getProducts';
import Link from 'next/link'; 

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllCategories().then(data => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-2xl animate-pulse text-blue-600">Loading Categories...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-slate-900 mb-10 text-center uppercase tracking-tighter">
        Shop by <span className="text-blue-600">Category</span>
      </h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((cat: any) => (
    
          <Link href={`/Categories/${cat._id}`} key={cat._id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl bg-gray-100 aspect-square mb-4 border border-gray-100 shadow-sm group-hover:shadow-2xl transition-all duration-500">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
        
              <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                 <span className="bg-white text-slate-900 px-6 py-2 rounded-full font-black shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Products
                 </span>
              </div>
            </div>
            <h3 className="text-center font-black text-slate-800 text-xl group-hover:text-blue-600 transition-colors">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}