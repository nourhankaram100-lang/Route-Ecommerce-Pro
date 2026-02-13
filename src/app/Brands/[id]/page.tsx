"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getFilteredProducts } from '../../_lib/getProducts';
import ProductCard from '../../Products/productCard';

export default function BrandDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFilteredProducts('brand', id as string).then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-20 text-center font-bold">Loading Brand items...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-8 italic text-blue-600">Brand Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((item: any) => (
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}