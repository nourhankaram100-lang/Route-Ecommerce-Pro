// "use client";
// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useCart } from "../../_context/CartContext";
// import { useWishlist } from "../../_context/WishlistContext";
// import { Heart, ShoppingCart, Menu, X } from "lucide-react";
// import { useSession, signOut } from "next-auth/react"; 

// export default function Navbar() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [isMounted, setIsMounted] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);


//   const { data: session }: any = useSession();
//   const userToken = session?.token; 

  
//   const { cartCount, getCartItems }: any = useCart();
//   const { wishlistIds }: any = useWishlist();

//   useEffect(() => {
//     setIsMounted(true);
   
//     if (userToken) {
//       getCartItems();
//     }
//   }, [userToken, getCartItems]);

//   function handleLogout() {
//     setIsMenuOpen(false);

//     signOut({ callbackUrl: "/Login" });
//   }

//   if (!isMounted) return null;

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Products", path: "/Products" },
//     { name: "Categories", path: "/Categories" },
//     { name: "Brands", path: "/Brands" },
//     { name: "Wishlist", path: "/wishlist" },
//   ];

//   return (
//     <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-lg sticky top-0 z-50 text-white font-sans">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
          
//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-blue-400"
//             >
//               {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
//             </button>
//           </div>

       
//           <div className="flex-shrink-0">
//             <Link
//               href="/"
//               className="text-2xl font-black italic tracking-tighter transition-transform hover:scale-105 inline-block"
//             >
//               <span className="text-white">Fresh</span>
//               <span className="text-blue-400">Cart</span>
//             </Link>
//           </div>


//           <div className="hidden md:flex space-x-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 href={link.path}
//                 className={`${pathname === link.path ? "text-blue-400 font-bold underline decoration-2 underline-offset-8" : "text-gray-300"} text-[10px] uppercase tracking-widest font-bold hover:text-white transition-all`}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//           <div className="flex items-center space-x-2 md:space-x-4">
//             {userToken && (
//               <>
            
//                 <Link
//                   href="/wishlist"
//                   className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
//                 >
//                   <Heart
//                     size={22}
//                     className={`${wishlistIds?.length > 0 ? "text-red-500 fill-red-500" : "text-gray-300"} group-hover:scale-110 transition-all`}
//                   />
//                   {wishlistIds?.length > 0 && (
//                     <span className="absolute -top-0 -right-0 bg-red-600 text-white text-[9px] font-black rounded-full h-4 w-4 flex items-center justify-center shadow-lg">
//                       {wishlistIds.length}
//                     </span>
//                   )}
//                 </Link>

              
//                 <Link
//                   href="/Cart"
//                   className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
//                 >
//                   <ShoppingCart
//                     size={22}
//                     className="text-gray-300 group-hover:text-blue-400 group-hover:scale-110 transition-all"
//                   />
//                   {cartCount > 0 && (
//                     <span className="absolute -top-0 -right-0 bg-blue-500 text-white text-[9px] font-black rounded-full h-4 w-4 flex items-center justify-center animate-bounce shadow-lg">
//                       {cartCount}
//                     </span>
//                   )}
//                 </Link>
//               </>
//             )}


//             <div className="hidden md:flex items-center space-x-3 border-l border-slate-700 pl-4">
//               {!userToken ? (
//                 <>
//                   <Link href="/Login" className="text-xs font-bold uppercase text-gray-300 hover:text-white transition-all">
//                     Login
//                   </Link>
//                   <Link href="/Register" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase transition-all shadow-xl active:scale-95">
//                     Sign Up
//                   </Link>
//                 </>
//               ) : (
//                 <button onClick={handleLogout} className="px-5 py-2 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-blue-100 hover:bg-white/10 hover:border-blue-500/50 transition-all">
//                   Logout
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <div 
//         className={`md:hidden fixed inset-0 z-40 transition-all duration-500 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        
//         <div className="absolute top-0 left-0 w-[75%] h-full bg-gradient-to-b from-slate-900 via-blue-900 to-black p-8 shadow-2xl">
//           <div className="flex flex-col h-full">
//             <div className="mb-10">
//                 <span className="text-2xl font-black italic">Fresh<span className="text-blue-400">Cart</span></span>
//             </div>

//             <div className="flex flex-col space-y-6">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   href={link.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={`text-lg font-black uppercase tracking-tighter ${pathname === link.path ? "text-blue-400" : "text-gray-300"}`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//             </div>

//             <div className="mt-auto pt-10 border-t border-white/10">
//               {!userToken ? (
//                 <div className="flex flex-col space-y-4">
//                   <Link href="/Login" onClick={() => setIsMenuOpen(false)} className="text-center py-3 text-gray-300 font-bold uppercase">Login</Link>
//                   <Link href="/Register" onClick={() => setIsMenuOpen(false)} className="bg-blue-600 text-center py-4 rounded-2xl font-black uppercase">Sign Up</Link>
//                 </div>
//               ) : (
//                 <button onClick={handleLogout} className="w-full bg-red-600/20 border border-red-500/50 text-red-500 py-4 rounded-2xl font-black uppercase tracking-widest">
//                   Logout
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }




























































"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "../../_context/CartContext";
import { useWishlist } from "../../_context/WishlistContext";
import { Heart, ShoppingCart, Menu, X, Sun, Moon } from "lucide-react";
import { useSession, signOut } from "next-auth/react"; 
import { useTheme } from "next-themes"; // مكتبة الثيم

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme(); // تفعيل التحكم في الألوان

  const { data: session }: any = useSession();
  const userToken = session?.token; 

  const { cartCount, getCartItems }: any = useCart();
  const { wishlistIds }: any = useWishlist();

  useEffect(() => {
    setIsMounted(true);
    if (userToken) {
      getCartItems();
    }
  }, [userToken, getCartItems]);

  function handleLogout() {
    setIsMenuOpen(false);
    signOut({ callbackUrl: "/Login" });
  }

  // منع مشاكل الـ Hydration في Next.js
  if (!isMounted) return null;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/Products" },
    { name: "Categories", path: "/Categories" },
    { name: "Brands", path: "/Brands" },
    { name: "Wishlist", path: "/wishlist" },
  ];

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-[#05070a] dark:via-[#0f172a] dark:to-[#05070a] shadow-lg sticky top-0 z-50 text-white font-sans transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-blue-400"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-black italic tracking-tighter transition-transform hover:scale-105 inline-block"
            >
              <span className="text-white">Fresh</span>
              <span className="text-blue-400">Cart</span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`${pathname === link.path ? "text-blue-400 font-bold underline decoration-2 underline-offset-8" : "text-gray-300"} text-[10px] uppercase tracking-widest font-bold hover:text-white transition-all`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Icons & Theme Toggle */}
          <div className="flex items-center space-x-2 md:space-x-4">
            
            {/* --- زر تبديل الوضع (Dark/Light) --- */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/20 transition-all group"
              title="Change Theme"
            >
              {theme === "dark" ? (
                <Sun size={20} className="text-yellow-400 animate-pulse" />
              ) : (
                <Moon size={20} className="text-blue-300" />
              )}
            </button>

            {userToken && (
              <>
                <Link
                  href="/wishlist"
                  className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
                >
                  <Heart
                    size={22}
                    className={`${wishlistIds?.length > 0 ? "text-red-500 fill-red-500" : "text-gray-300"} group-hover:scale-110 transition-all`}
                  />
                  {wishlistIds?.length > 0 && (
                    <span className="absolute -top-0 -right-0 bg-red-600 text-white text-[9px] font-black rounded-full h-4 w-4 flex items-center justify-center shadow-lg">
                      {wishlistIds.length}
                    </span>
                  )}
                </Link>

                <Link
                  href="/Cart"
                  className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
                >
                  <ShoppingCart
                    size={22}
                    className="text-gray-300 group-hover:text-blue-400 group-hover:scale-110 transition-all"
                  />
                  {cartCount > 0 && (
                    <span className="absolute -top-0 -right-0 bg-blue-500 text-white text-[9px] font-black rounded-full h-4 w-4 flex items-center justify-center animate-bounce shadow-lg">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            <div className="hidden md:flex items-center space-x-3 border-l border-white/10 pl-4">
              {!userToken ? (
                <>
                  <Link href="/Login" className="text-xs font-bold uppercase text-gray-300 hover:text-white transition-all">
                    Login
                  </Link>
                  <Link href="/Register" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase transition-all shadow-xl active:scale-95">
                    Sign Up
                  </Link>
                </>
              ) : (
                <button onClick={handleLogout} className="px-5 py-2 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-blue-100 hover:bg-white/10 hover:border-blue-500/50 transition-all">
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div className="absolute top-0 left-0 w-[75%] h-full bg-gradient-to-b from-slate-900 via-blue-900 to-black p-8 shadow-2xl transition-colors duration-500">
          <div className="flex flex-col h-full text-white">
            <div className="mb-10">
                <span className="text-2xl font-black italic">Fresh<span className="text-blue-400">Cart</span></span>
            </div>
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-black uppercase tracking-tighter ${pathname === link.path ? "text-blue-400" : "text-gray-300"}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-10 border-t border-white/10">
              {!userToken ? (
                <div className="flex flex-col space-y-4">
                  <Link href="/Login" onClick={() => setIsMenuOpen(false)} className="text-center py-3 text-gray-300 font-bold uppercase">Login</Link>
                  <Link href="/Register" onClick={() => setIsMenuOpen(false)} className="bg-blue-600 text-center py-4 rounded-2xl font-black uppercase">Sign Up</Link>
                </div>
              ) : (
                <button onClick={handleLogout} className="w-full bg-red-600/20 border border-red-500/50 text-red-500 py-4 rounded-2xl font-black uppercase tracking-widest">
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}