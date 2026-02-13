"use client";
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export default function Register() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().min(3, 'Name must be at least 3 chars').max(20, 'Too long').required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().matches(/^[A-Z][a-z0-9]{5,10}$/, 'Password must start with uppercase and be 6-11 chars').required('Required'),
    rePassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match').required('Required'),
    phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number').required('Required'),
  });

  async function handleRegister(values: RegisterValues) {
    setIsLoading(true);
    try {
      const { data } = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', values);
      if (data.message === 'success') {
        toast.success('Account created successfully! 🎉');
        // الانتقال لصفحة اللوجين
        router.push('/Login'); 
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  const formik = useFormik<RegisterValues>({
    initialValues: { name: '', email: '', password: '', rePassword: '', phone: '' },
    validationSchema,
    onSubmit: handleRegister,
  });

  // تحديد الـ Type هنا عشان TypeScript يعرف الأسماء بالظبط
  const fields: { name: keyof RegisterValues; type: string; label: string; placeholder: string }[] = [
    { name: 'name', type: 'text', label: 'Full Name', placeholder: 'John Doe' },
    { name: 'email', type: 'email', label: 'Email Address', placeholder: 'example@mail.com' },
    { name: 'phone', type: 'tel', label: 'Phone Number', placeholder: '01xxxxxxxxx' },
    { name: 'password', type: 'password', label: 'Password', placeholder: '••••••••' },
    { name: 'rePassword', type: 'password', label: 'Confirm Password', placeholder: '••••••••' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 py-12 px-4">
      <div className="max-w-xl w-full p-10 bg-white rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100/50">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-900 italic tracking-tight">
            Create <span className="text-blue-600">Account</span>
          </h1>
          <p className="text-gray-400 mt-2 font-medium">Join us and start shopping 🛒</p>
        </div>
        
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 ml-4 tracking-widest">
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className={`w-full p-4 px-6 rounded-2xl border ${
                  formik.errors[field.name] && formik.touched[field.name] 
                  ? 'border-red-300 ring-red-50' 
                  : 'border-gray-100 focus:border-blue-500'
                } bg-gray-50/50 outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all duration-300`}
                {...formik.getFieldProps(field.name)}
              />
              {formik.errors[field.name] && formik.touched[field.name] && (
                <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold italic">
                  *{formik.errors[field.name]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-slate-900 text-white p-5 rounded-[1.5rem] font-black text-lg hover:bg-blue-600 transition-all duration-500 shadow-xl shadow-blue-200 active:scale-[0.98] disabled:bg-gray-300 mt-6 flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Register Now 🚀'
            )}
          </button>
          
          <p className="text-center text-sm text-gray-500 font-medium mt-4">
            Already have an account? 
            <span 
              onClick={() => router.push('/Login')} 
              className="text-blue-600 font-bold cursor-pointer hover:underline ml-1"
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}