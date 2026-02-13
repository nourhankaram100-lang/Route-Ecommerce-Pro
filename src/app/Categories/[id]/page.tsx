"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getFilteredProducts } from '../../_lib/getProducts';
import ProductCard from '../../Products/productCard';

export default function CategoryDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFilteredProducts('category', id as string).then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-20 text-center font-bold">Loading products...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-8 italic">Products in this Category ({products.length})</h1>
      
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item: any) => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      ) : (
        <p className="text-center py-20 text-gray-500">No products found in this category.</p>
      )}
    </div>
  );
}


