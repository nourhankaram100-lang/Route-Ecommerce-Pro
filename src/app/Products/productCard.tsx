"use client";
import React from 'react';
import Link from 'next/link';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../_context/CartContext';
import { useWishlist } from '../_context/WishlistContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSession } from 'next-auth/react';
export default function ProductCard({ product }: { product: any }) {

  const router = useRouter();
  const { data: session } = useSession(); 
  const { addToCart } = useCart();
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();

  const isFav = wishlistIds?.includes(product._id);


  const handleAddToCart = () => {

    const token = localStorage.getItem("userToken");

    if (
      !token ||
      token === "undefined" ||
      token === "null" ||
      !session 
    ) {
      toast.error("Please login first to start shopping! 👋", {
        duration: 2000,
        style: {
          borderRadius: '15px',
          background: '#1e293b',
          color: '#fff',
          fontSize: '12px',
          fontWeight: 'bold',
        },
      });

      router.push('/Login');
      return;
    }

    addToCart(product._id);
  };

 
  const handleWishlist = () => {

    const token = localStorage.getItem("userToken");

    if (
      !token ||
      token === "undefined" ||
      token === "null" ||
      !session 
    ) {
      toast.error("Login to add items to wishlist! ❤️");
      router.push('/Login');
      return;
    }

    if (isFav) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product._id);
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col h-full">

      <button
        onClick={handleWishlist}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 shadow-sm backdrop-blur-sm
          ${isFav ? 'bg-red-50 text-red-500 scale-110' : 'bg-white/80 text-gray-400 hover:text-red-500'}`}
      >
        <Heart
          size={18}
          fill={isFav ? "currentColor" : "none"}
          className={isFav ? "animate-pulse" : ""}
        />
      </button>

      <Link href={`/Products/${product._id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-50 p-6 cursor-pointer">
          <img
            src={product.imageCover}
            alt={product.title}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
          />

          {product.priceAfterDiscount && (
            <span className="absolute bottom-3 left-3 bg-red-50 text-red-600 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm border border-red-100">
              SALE
            </span>
          )}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-grow">

        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {product.category?.name || 'Category'}
          </span>

          <div className="flex items-center gap-1 text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-bold">
              {product.ratingsAverage}
            </span>
          </div>
        </div>

        <Link href={`/Products/${product._id}`}>
          <h3 className="text-gray-800 font-bold text-sm line-clamp-2 mb-3 hover:text-blue-600 transition-colors cursor-pointer h-10 leading-snug">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-900 leading-none">
              {product.price}
              <small className="text-[10px] font-medium uppercase text-gray-500"> egp</small>
            </span>

            {product.priceAfterDiscount && (
              <span className="text-[11px] text-gray-400 line-through mt-1">
                {product.price + 200} EGP
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-slate-900 hover:bg-blue-600 text-white p-3 rounded-xl transition-all duration-300 transform active:scale-90 shadow-lg shadow-slate-200 flex items-center justify-center group/btn"
          >
            <ShoppingCart size={18} className="group-hover/btn:animate-bounce" />
          </button>
        </div>
      </div>
    </div>
  );
}
