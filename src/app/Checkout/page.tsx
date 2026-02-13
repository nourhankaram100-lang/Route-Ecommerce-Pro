// "use client";
// import React, { useState } from "react";
// import { useFormik } from "formik";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { CreditCard, Truck, MapPin, Phone, Building2 } from "lucide-react";
// import { useCart } from "../_context/CartContext";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";

// export default function Checkout() {
//   const [loading, setLoading] = useState(false);

//   const { cartId, setCartCount, clearCart } = useCart() as any;
//   const { data: session }: any = useSession();
//   const router = useRouter();

//   const formik = useFormik({
//     initialValues: {
//       details: "",
//       phone: "",
//       city: "",
//     },
//     onSubmit: () => {},
//   });

//   async function payOnline() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );
//       if (data.status === "success") {
//         window.location.href = data.session.url;
//       }
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Online Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function payCash() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );

//       if (data.status === "success") {
//         if (clearCart) {
//           await clearCart();
//         }

//         setCartCount(0);
//         if (session?.user?.id) {
//           localStorage.setItem("userOwner", session.user.id);
//         }

//         toast.success("Order Placed Successfully! 👋");

//         setTimeout(() => {
//           router.push("/Allorders");
//         }, 1500);
//       }


//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Cash Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4">
//       <div className="max-w-xl mx-auto bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-blue-100 border border-white">
//         <h1 className="text-3xl font-black italic uppercase mb-8 border-l-8 border-blue-600 pl-4">
//           Checkout <span className="text-blue-600">Now</span>
//         </h1>

//         <div className="space-y-5">
//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <MapPin size={12} /> Street Details
//             </label>
//             <input
//               name="details"
//               onChange={formik.handleChange}
//               value={formik.values.details}
//               placeholder="e.g. 12 Street, Apartment 4"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Phone size={12} /> Phone Number
//             </label>
//             <input
//               name="phone"
//               onChange={formik.handleChange}
//               value={formik.values.phone}
//               placeholder="01XXXXXXXXX"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Building2 size={12} /> City
//             </label>
//             <input
//               name="city"
//               onChange={formik.handleChange}
//               value={formik.values.city}
//               placeholder="e.g. Cairo"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
//             <button
//               type="button"
//               onClick={payCash}
//               disabled={loading}
//               className="p-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <Truck size={18} /> {loading ? "Processing..." : "Cash Order"}
//             </button>

//             <button
//               type="button"
//               onClick={payOnline}
//               disabled={loading}
//               className="p-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <CreditCard size={18} />{" "}
//               {loading ? "Redirecting..." : "Pay Online"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

















// "use client";
// import React, { useState } from "react";
// import { useFormik } from "formik";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { CreditCard, Truck, MapPin, Phone, Building2 } from "lucide-react";
// import { useCart } from "../_context/CartContext";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";

// export default function Checkout() {
//   const [loading, setLoading] = useState(false);

//   const { cartId, setCartCount, clearCart } = useCart() as any;
//   const { data: session }: any = useSession();
//   const router = useRouter();

//   const formik = useFormik({
//     initialValues: {
//       details: "",
//       phone: "",
//       city: "",
//     },
//     onSubmit: () => {},
//   });

//   async function payOnline() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       // حفظ الـ ID قبل المغادرة لضمان ظهوره في All Orders لاحقاً
//       if (session?.user?.id || (session?.user as any)?._id) {
//         localStorage.setItem("userOwner", session?.user?.id || (session?.user as any)?._id);
//       }

//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );
      
//       if (data.status === "success") {
//         // في الدفع أونلاين، لا نمسح السلة يدوياً هنا، السيرفر سيتكفل بذلك بعد الدفع الناجح
//         window.location.href = data.session.url;
//       }
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Online Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function payCash() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );

//       if (data.status === "success") {
//         // التأكد من حفظ الـ ID عشان صفحة Allorders تشوفه
//         const userId = session?.user?.id || (session?.user as any)?._id;
//         if (userId) {
//           localStorage.setItem("userOwner", userId);
//         }

//         // مسح السلة بعد نجاح عملية الأوردر فقط
//         if (typeof clearCart === 'function') {
//            await clearCart();
//         }
//         setCartCount(0);

//         toast.success("Order Placed Successfully! 👋");

//         // تأخير التوجيه لضمان استقرار حالة السلة
//         setTimeout(() => {
//           router.push("/Allorders");
//         }, 1500);
//       }
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Cash Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4">
//       <div className="max-w-xl mx-auto bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-blue-100 border border-white">
//         <h1 className="text-3xl font-black italic uppercase mb-8 border-l-8 border-blue-600 pl-4">
//           Checkout <span className="text-blue-600">Now</span>
//         </h1>

//         <div className="space-y-5">
//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <MapPin size={12} /> Street Details
//             </label>
//             <input
//               name="details"
//               onChange={formik.handleChange}
//               value={formik.values.details}
//               placeholder="e.g. 12 Street, Apartment 4"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Phone size={12} /> Phone Number
//             </label>
//             <input
//               name="phone"
//               onChange={formik.handleChange}
//               value={formik.values.phone}
//               placeholder="01XXXXXXXXX"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Building2 size={12} /> City
//             </label>
//             <input
//               name="city"
//               onChange={formik.handleChange}
//               value={formik.values.city}
//               placeholder="e.g. Cairo"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
//             <button
//               type="button"
//               onClick={payCash}
//               disabled={loading}
//               className="p-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <Truck size={18} /> {loading ? "Processing..." : "Cash Order"}
//             </button>

//             <button
//               type="button"
//               onClick={payOnline}
//               disabled={loading}
//               className="p-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <CreditCard size={18} />{" "}
//               {loading ? "Redirecting..." : "Pay Online"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
































// "use client";
// import React, { useState } from "react";
// import { useFormik } from "formik";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { CreditCard, Truck, MapPin, Phone, Building2 } from "lucide-react";
// import { useCart } from "../_context/CartContext";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";

// export default function Checkout() {
//   const [loading, setLoading] = useState(false);
//   const { cartId, setCartCount, clearCart } = useCart() as any;
//   const { data: session }: any = useSession();
//   const router = useRouter();

//   const formik = useFormik({
//     initialValues: {
//       details: "",
//       phone: "",
//       city: "",
//     },
//     onSubmit: () => {},
//   });

//   // حفظ الـ ID عشان Allorders تشوفه دايما
//   const saveUserId = () => {
//     const userId = session?.user?.id || (session?.user as any)?._id;
//     if (userId) {
//       localStorage.setItem("userOwner", userId);
//     }
//   };

//   async function payOnline() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       saveUserId(); // حفظ الـ ID قبل ما نخرج من الصفحة
//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );
//       if (data.status === "success") {
//         window.location.href = data.session.url;
//       }
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Online Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function payCash() {
//     if (!formik.values.details || !formik.values.phone || !formik.values.city) {
//       return toast.error("All fields are required!");
//     }
//     if (!cartId) return toast.error("Cart ID is missing!");

//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//         `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
//         { shippingAddress: formik.values },
//         { headers: { token: session?.token } },
//       );

//       if (data.status === "success") {
//         saveUserId(); // حفظ الـ ID للتأكيد
        
//         // 🚨 التعديل الأهم: بنصفر العداد بس الأول
//         setCartCount(0);
        
//         toast.success("Order Placed Successfully! 👋");

//         // بننقل اليوزر لصفحة الـ Allorders الأول
//         router.push("/Allorders");

//         // وبعد ما نضمن إنه مشي من الصفحة، نمسح الكارت في الخلفية
//         setTimeout(async () => {
//           if (clearCart) await clearCart();
//         }, 1000);
//       }
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Error in Cash Payment");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4">
//       <div className="max-w-xl mx-auto bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-blue-100 border border-white">
//         <h1 className="text-3xl font-black italic uppercase mb-8 border-l-8 border-blue-600 pl-4">
//           Checkout <span className="text-blue-600">Now</span>
//         </h1>

//         <div className="space-y-5">
//           {/* Inputs - نفس التصميم بالظبط */}
//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <MapPin size={12} /> Street Details
//             </label>
//             <input
//               name="details"
//               onChange={formik.handleChange}
//               value={formik.values.details}
//               placeholder="e.g. 12 Street, Apartment 4"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Phone size={12} /> Phone Number
//             </label>
//             <input
//               name="phone"
//               onChange={formik.handleChange}
//               value={formik.values.phone}
//               placeholder="01XXXXXXXXX"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div>
//             <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest">
//               <Building2 size={12} /> City
//             </label>
//             <input
//               name="city"
//               onChange={formik.handleChange}
//               value={formik.values.city}
//               placeholder="e.g. Cairo"
//               className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-blue-500 outline-none transition-all font-medium text-black"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
//             <button
//               type="button"
//               onClick={payCash}
//               disabled={loading}
//               className="p-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <Truck size={18} /> {loading ? "Processing..." : "Cash Order"}
//             </button>

//             <button
//               type="button"
//               onClick={payOnline}
//               disabled={loading}
//               className="p-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
//             >
//               <CreditCard size={18} /> {loading ? "Redirecting..." : "Pay Online"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




























"use client";
import React, { useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import toast from "react-hot-toast";
import { CreditCard, Truck, MapPin, Phone, Building2 } from "lucide-react";
import { useCart } from "../_context/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  const { cartId } = useCart() as any; // شلنا clearCart و setCartCount من هنا لأننا مش هنمسح هنا
  const { data: session }: any = useSession();
  const router = useRouter();

  const formik = useFormik({
    initialValues: { details: "", phone: "", city: "" },
    onSubmit: () => {},
  });

  async function payOnline() {
    if (!formik.values.details || !formik.values.phone || !formik.values.city) {
      return toast.error("All fields are required!");
    }
    if (!cartId) return toast.error("Cart ID is missing!");

    setLoading(true);
    try {
      const userId = session?.user?.id || (session?.user as any)?._id;
      if (userId) localStorage.setItem("userOwner", userId);

      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
        { shippingAddress: formik.values },
        { headers: { token: session?.token } }
      );
      if (data.status === "success") window.location.href = data.session.url;
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error in Online Payment");
    } finally {
      setLoading(false);
    }
  }

  async function payCash() {
    if (!formik.values.details || !formik.values.phone || !formik.values.city) {
      return toast.error("All fields are required!");
    }
    if (!cartId) return toast.error("Cart ID is missing!");

    setLoading(true);
    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        { shippingAddress: formik.values },
        { headers: { token: session?.token } }
      );

      if (data.status === "success") {
        const userId = session?.user?.id || (session?.user as any)?._id;
        if (userId) localStorage.setItem("userOwner", userId);

        toast.success("Order Placed Successfully! 👋");
        
        // التوجه للصفحة فوراً والداتا لسه موجودة في السيرفر
        router.push("/Allorders");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error in Cash Payment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-blue-100 border border-white">
        <h1 className="text-3xl font-black italic uppercase mb-8 border-l-8 border-blue-600 pl-4">
          Checkout <span className="text-blue-600">Now</span>
        </h1>
        <div className="space-y-5">
          <div>
            <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest"><MapPin size={12} /> Street Details</label>
            <input name="details" onChange={formik.handleChange} value={formik.values.details} placeholder="e.g. 12 Street" className="w-full p-4 bg-slate-50 rounded-2xl outline-none transition-all text-black" />
          </div>
          <div>
            <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest"><Phone size={12} /> Phone Number</label>
            <input name="phone" onChange={formik.handleChange} value={formik.values.phone} placeholder="01XXXXXXXXX" className="w-full p-4 bg-slate-50 rounded-2xl outline-none transition-all text-black" />
          </div>
          <div>
            <label className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 mb-2 ml-2 tracking-widest"><Building2 size={12} /> City</label>
            <input name="city" onChange={formik.handleChange} value={formik.values.city} placeholder="Cairo" className="w-full p-4 bg-slate-50 rounded-2xl outline-none transition-all text-black" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <button type="button" onClick={payCash} disabled={loading} className="p-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50">
              <Truck size={18} /> {loading ? "Processing..." : "Cash Order"}
            </button>
            <button type="button" onClick={payOnline} disabled={loading} className="p-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50">
              <CreditCard size={18} /> {loading ? "Redirecting..." : "Pay Online"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}