"use client";
import React, { useEffect, useState } from 'react';
import { useWishlist } from '../_context/WishlistContext';
import ProductCard from '../Products/productCard'; 
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { getWishlist, removeFromWishlist } = useWishlist();
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  
  const loadWishlist = async () => {
    setLoading(true);
    const data = await getWishlist();
    if (data) setWishlistItems(data);
    setLoading(false);
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-red-50 rounded-2xl text-red-500">
          <Heart size={32} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">My Favorites</h1>
          <p className="text-gray-500 font-medium text-sm">You have {wishlistItems.length} items in your wishlist</p>
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed">
          <Heart size={60} className="mx-auto text-gray-200 mb-4" />
          <h2 className="text-xl font-bold text-gray-400">Your wishlist is empty</h2>
          <Link href="/" className="mt-6 inline-block bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-blue-600 transition-all">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((product) => (
            <div key={product._id} className="relative group">
               <ProductCard product={product} />
         
               <button 
                onClick={async () => {
                  await removeFromWishlist(product._id);
                  loadWishlist(); 
                }}
                className="absolute top-2 left-2 z-20 p-2 bg-white/90 text-gray-400 hover:text-red-500 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
               >
                 <Trash2 size={16} />
               </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}