"use client";
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* 1. الطبقة المتدرجة (Gradient Background) */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 -z-10"></div>
      
      {/* 2. الأشكال الجمالية في الخلفية */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Section 1: Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tighter italic">
              FRESH<span className="text-blue-400">CART</span>
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm">
              Your ultimate destination for premium electronics and fashion. We provide quality products with the best prices and fastest delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-blue-400 rounded-lg transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-red-500 rounded-lg transition-all duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-blue-300 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="/" className="hover:text-white hover:translate-x-2 inline-block transition-all">Home Page</a></li>
              <li><a href="/Products" className="hover:text-white hover:translate-x-2 inline-block transition-all">All Products</a></li>
              <li><a href="/Categories" className="hover:text-white hover:translate-x-2 inline-block transition-all">Categories</a></li>
              <li><a href="/Brands" className="hover:text-white hover:translate-x-2 inline-block transition-all">Our Brands</a></li>
            </ul>
          </div>

          {/* Section 3: Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-blue-300 uppercase tracking-widest">Support</h3>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-all">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-all">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-all">Order Tracking</a></li>
              <li><a href="#" className="hover:text-white transition-all">Return Policy</a></li>
            </ul>
          </div>

          {/* Section 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold mb-6 text-blue-300 uppercase tracking-widest">Contact Us</h3>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <MapPin size={18} className="text-blue-400" />
              <span>123 Market St, Cairo, Egypt</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <Phone size={18} className="text-blue-400" />
              <span>+20 123 456 7890</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <Mail size={18} className="text-blue-400" />
              <span>support@freshcart.com</span>
            </div>
          </div>

        </div>

        {/* 3. Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500 uppercase tracking-widest">
          <p>© 2026 FreshCart. Made with ❤️ by You</p>
          <div className="flex gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Mastercard" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Paypal" />
          </div>
        </div>
      </div>
    </footer>
  );
}