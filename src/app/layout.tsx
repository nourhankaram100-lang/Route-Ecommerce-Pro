import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from './_(components)/navbar/Navbar';
import Footer from './_(components)/Footer/Footer';
import "../../node_modules/@fortawesome/fontawesome-free/css/all.min.css";

import AppProviders from "./_context/AppProviders"; 

import { Providers } from "./providers"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "🛒FreshCart",
  description: "Best gadgets in the market",
  themeColor: "#00bfff",
  icons: {
    icon: "./favicon (2).png", 
    apple: "/apple-touch-icon.png", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col transition-colors duration-300`}>
        
       
        <Providers>
          <AppProviders>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </AppProviders>
        </Providers>

      </body>
    </html>
  );
}