"use client";
import React, { useEffect, useState } from 'react';
import { getAllBrands } from '../_lib/getProducts';
import Link from 'next/link'; 

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllBrands().then(data => {
      setBrands(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-2xl animate-pulse text-blue-600">Loading Brands...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">
        Our Premium <span className="text-blue-600">Brands</span>
      </h1>
      <p className="text-gray-500 mb-12 max-w-lg mx-auto italic font-medium">
        We partner with the best names in the industry to bring you quality products.
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {brands.map((brand: any) => (
      

          <Link 
            href={`/Brands/${brand._id}`} 
            key={brand._id} 
            className="group p-6 bg-white border border-gray-100 rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer duration-500"
          >
            <img 
              src={brand.image} 
              alt={brand.name} 
              className="max-h-16 w-full object-contain transform group-hover:scale-110 transition-transform duration-500" 
            />
          </Link>
        ))}
      </div>
    </div>
  );
}