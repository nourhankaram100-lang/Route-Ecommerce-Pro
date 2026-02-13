// "use client";
// import React, { useEffect, useState } from 'react';
// import { useWishlist } from '../../_context/WishlistContext';
// import ProductCard from '../../Products/productCard';
// import { HeartOff } from 'lucide-react';

// export default function WishlistPage() {
//   const { getWishlist } = useWishlist();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     getWishlist().then((data: any) => {
//       setProducts(data);
//       setLoading(false);
//     });
//   }, []);

//   if (loading) return <div className="h-screen flex justify-center items-center font-black italic text-2xl text-blue-600 animate-pulse">Loading Your Favorites...</div>;

//   return (
//     <div className="container mx-auto p-10 min-h-screen">
//       <div className="flex items-center gap-4 mb-10 border-b pb-5">
//         <div className="bg-red-100 p-3 rounded-2xl text-red-600"><Heart size={30} fill="currentColor" /></div>
//         <h1 className="text-4xl font-black italic text-slate-900">My <span className="text-red-500">Wishlist</span></h1>
//       </div>

//       {products?.length === 0 ? (
//         <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
//           <HeartOff size={80} className="mx-auto text-gray-300 mb-5" />
//           <p className="text-xl font-bold text-gray-400">Your wishlist is empty!</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
//           {products.map((product: any) => (
//             <ProductCard key={product._id} product={product} />
//           ))}
//         </div>
//       )}
//     </div>
//   );







"use client";
import React, { useEffect, useState } from 'react';
import { useWishlist } from '../../_context/WishlistContext';
import ProductCard from '../../Products/productCard'; // تأكدي إن المسار ده صح
import { HeartOff, Heart } from 'lucide-react'; // 👈 ضفت هنا Heart

export default function WishlistPage() {
  const { getWishlist } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlist() {
      try {
        const data = await getWishlist();
        // بنعمل فحص لو الداتا موجودة فعلاً
        if (data) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching wishlist", error);
      } finally {
        setLoading(false);
      }
    }
    fetchWishlist();
  }, [getWishlist]); // إضافة getWishlist كـ Dependency

 if (loading) {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="h-10 w-48 bg-gray-200 rounded-lg animate-pulse mb-10"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-80 bg-gray-100 rounded-3xl animate-pulse"></div>
        ))}
      </div>
    </div>
  );
}

  return (
    <div className="container mx-auto px-6 py-12 min-h-screen">
      {/* Header Section */}
      <div className="flex items-center gap-5 mb-12 border-b border-gray-100 pb-8">
        <div className="bg-gradient-to-br from-red-500 to-pink-500 p-4 rounded-[1.5rem] shadow-lg shadow-red-200 text-white">
          <Heart size={32} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-4xl font-black italic text-slate-900 tracking-tight">
            My <span className="text-red-500 underline decoration-red-100 underline-offset-8">Wishlist</span>
          </h1>
          <p className="text-gray-400 font-medium mt-1">Keep track of the products you love</p>
        </div>
      </div>

      {/* Products Grid or Empty State */}
      {products.length === 0 ? (
        <div className="text-center py-24 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <div className="relative inline-block mb-6">
            <HeartOff size={100} className="text-gray-200" />
            <div className="absolute inset-0 animate-ping opacity-20 bg-red-400 rounded-full"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Your wishlist is empty!</h2>
          <p className="text-gray-400 font-medium mb-8">Start adding some items you like to see them here.</p>
          <button 
             onClick={() => window.location.href = '/'}
             className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95"
          >
            Go Shopping 🚀
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <div key={product._id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}