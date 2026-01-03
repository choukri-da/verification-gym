"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Mail, Lock, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import Link from "next/link";

export default function Signin() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const { email, password } = formData;

    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Failed to sign in.");
        return;
      }

      const { access_token, refresh_token, role } = data;

      // ✅ Set Supabase session
      const { error: sessionError } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (sessionError) {
        console.error("Error setting session:", sessionError);
        setErrorMessage("Session setup failed.");
        return;
      }

      // ✅ Redirect based on role
      const userRole = (role || "").toLowerCase();
      const redirectPaths: { [key: string]: string } = {
        doctor: "/dashboard/Doctor",
        coach: "/dashboard/Coach",
        admin: "/dashboard/Admin",
      };

      router.push(redirectPaths[userRole] || "/dashboard/Athelete");
    } catch (err) {
      console.error("Sign-in error:", err);
      setErrorMessage("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: "url('/pictures/Landingpage/Page1/Landing_page.jpg')",
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
      
      <div className="relative w-full max-w-md mx-auto p-6 sm:p-8 border-2 rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-2xl bg-white/90 backdrop-blur-sm border-[#68071A]">
        
        {/* Logo and Title */}
        <Link 
          href="/" 
          className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8 no-underline group"
        >
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 transition-transform group-hover:scale-105">
            <Image
              src="/pictures/Landingpage/logo/logo.png"
              alt="Logo"
              fill
              priority
              className="object-contain drop-shadow-md"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#68071A] to-[#920C2A] bg-clip-text text-transparent">
            Sign In
          </h2>
        </Link>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
              Email
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Mail size={20} />
              </div>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                onChange={handleChange}
                value={formData.email}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Lock size={20} />
              </div>
              <input
                id="password"
                type={passwordVisible ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                className="w-full pl-10 pr-12 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                onChange={handleChange}
                value={formData.password}
                disabled={loading}
                required
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                disabled={loading}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#68071A] disabled:opacity-50 transition-colors duration-200 p-1 rounded-lg hover:bg-gray-100"
                aria-label={passwordVisible ? "Hide password" : "Show password"}
              >
                {passwordVisible ? 
                  <EyeOff size={20} className="stroke-2" /> : 
                  <Eye size={20} className="stroke-2" />
                }
              </button>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 sm:p-4 rounded-xl bg-red-50 border-2 border-red-200 shadow-sm">
              <p className="text-red-700 text-sm font-medium text-center flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>
                {errorMessage}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#68071A] to-[#920C2A] text-white font-bold py-3 sm:py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base group"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        {/* Forgot Password Link */}
        <div className="mt-4 sm:mt-6 text-center">
          <button
            onClick={() => router.push("/forgot-password")}
            disabled={loading}
            className="text-sm text-gray-600 hover:text-[#68071A] hover:underline transition-all duration-200 font-medium disabled:opacity-50"
          >
            Forgot your password?
          </button>
        </div>

        {/* Separator */}
        <div className="relative my-4 sm:my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white/90 text-gray-500 text-xs sm:text-sm">New to our platform?</span>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <button
            onClick={() => router.push("/signup/1")}
            disabled={loading}
            className="text-[#68071A] font-bold hover:text-[#920C2A] hover:underline transition-all duration-200 text-base sm:text-lg disabled:opacity-50 transform hover:scale-105 active:scale-95"
          >
            Create an account
          </button>
        </div>

        {/* Decorative Footer */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-[#68071A] to-transparent rounded-full"></div>
      </div>
    </div>
  );
}