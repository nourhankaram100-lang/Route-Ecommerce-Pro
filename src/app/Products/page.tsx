"use client";
import React, { useEffect, useState } from 'react';
import { getAllProducts } from '../_lib/getProducts';
import ProductCard from '../Products/productCard';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      const data = await getAllProducts();
      setProducts(data);
      setLoading(false);
    }
    getData();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-2xl">Loading Products...</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">All Products</h1>
      
      {/* Grid System عشان يعرض 4 كروت في السطر في الشاشات الكبيرة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
















