"use client";
import React, { useState } from "react";
import { LogIn } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useCart } from "../_context/CartContext";
import Link from "next/link";
import { signIn } from "next-auth/react";
import axios from "axios";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const { setUserToken } = useCart() as any;

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Enter a valid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  async function handleLogin(values: LoginFormValues) {
    setIsLoading(true);
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        values,
      );

      if (data.message === "success") {
        localStorage.setItem("userOwner", data.user._id);
        localStorage.setItem("userToken", data.token);
        localStorage.setItem("userName", data.user.name);

        if (setUserToken) setUserToken(data.token);

        const result = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });

        if (result?.ok || data.token) {
          toast.success(`Welcome Back, ${data.user.name}! 👋`);
          router.push("/");
          setTimeout(() => {
            router.refresh();
          }, 500);
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  }

  const formik = useFormik<LoginFormValues>({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50/50 px-4 py-10">
      <div className="max-w-md w-full p-10 bg-white rounded-[3rem] shadow-xl border border-gray-100/50">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-900 italic tracking-tight">
            Welcome <span className="text-blue-600">Back!</span>
          </h1>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div className="relative group">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-4">
              Email Address
            </label>
            <input
              type="email"
              className={`w-full p-4 px-6 rounded-2xl border ${
                formik.errors.email && formik.touched.email
                  ? "border-red-300 ring-4 ring-red-50"
                  : "border-gray-100"
              } bg-gray-50/50 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
              {...formik.getFieldProps("email")}
            />
            {formik.errors.email && formik.touched.email && (
              <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="relative group">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-4">
              Password
            </label>
            <input
              type="password"
              className={`w-full p-4 px-6 rounded-2xl border ${
                formik.errors.password && formik.touched.password
                  ? "border-red-300 ring-4 ring-red-50"
                  : "border-gray-100"
              } bg-gray-50/50 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
              {...formik.getFieldProps("password")}
            />
            {formik.errors.password && formik.touched.password && (
              <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div className="text-right pr-2">
            <Link
              href="/forgot-password"
              className="text-xs font-bold text-blue-600 hover:underline italic"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white p-5 rounded-[1.5rem] font-black text-lg hover:bg-blue-600 transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 mt-4 disabled:bg-gray-400"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Login to Account <LogIn size={20} />
              </>
            )}
          </button>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 font-medium">
              Don't have an account?
              <Link
                href="/Register"
                className="text-blue-600 font-bold cursor-pointer hover:underline ml-1"
              >
                Register now
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
