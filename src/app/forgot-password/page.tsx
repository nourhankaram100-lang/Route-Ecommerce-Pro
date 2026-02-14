"use client";
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        { email },
      );
      if (data.statusMsg === "success") {
        toast.success(data.message);
        setStep(2);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error occurred");
    }
    setLoading(false);
  }

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          resetCode: resetCode.toString(),
        },
      );
      if (data.status === "Success") {
        toast.success("Code Verified");
        setStep(3);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid Code");
    }
    setLoading(false);
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          email,
          newPassword,
        },
      );
      if (data.token) {
        toast.success("Password changed successfully!");
        router.push("/Login");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to reset");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-black p-4">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 w-full max-w-md shadow-2xl">
        <h2 className="text-3xl font-black italic text-white mb-6 uppercase tracking-tighter">
          {step === 1 && "Forgot Password?"}
          {step === 2 && "Verify Code"}
          {step === 3 && "New Password"}
        </h2>

        {step === 1 && (
          <form onSubmit={handleForgotPassword} className="space-y-6">
            <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">
              Enter your email to receive a reset code
            </p>
            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all"
            >
              {loading ? "Sending..." : "Send Reset Code"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-6">
            <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">
              Check your inbox and enter the 6-digit code
            </p>
            <input
              type="text"
              placeholder="RESET CODE"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-center text-2xl tracking-[1rem] focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setResetCode(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all"
            >
              {loading ? "Verifying..." : "Verify Code"}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">
              Create a strong new password
            </p>
            <input
              type="password"
              placeholder="NEW PASSWORD"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-500 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all"
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
