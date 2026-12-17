"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";

export default function LoginPage() {
  return <Suspense fallback={<p>Loading sign-in…</p>}><LoginForm /></Suspense>;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoggedIn, user } = useAuth();
  const { showNotification } = useNotification();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get dynamic redirect route from URL parameter
  const redirect = searchParams.get("redirect") || "/";

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.role === "admin") {
        router.push("/dashboard");
      } else {
        router.push(redirect);
      }
    }
  }, [isLoggedIn, user, router, redirect]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      setIsSubmitting(false);
      return;
    }

    const result = await login(email.trim(), password);
    setIsSubmitting(false);

    if (result.success) {
      // The useEffect will handle redirection
    } else {
      setError(result.error || "Invalid credentials.");
      showNotification(result.error || "Login failed.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#090e1a] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors duration-300 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-[#0f172a]/80 dark:backdrop-blur-md p-8 md:p-10 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl transition-all duration-300 animate-slideIn">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#15305b] dark:text-white tracking-tight">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in to access your DiaLabSHM CVD account.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg font-medium text-center animate-pulse">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                <FaEnvelope />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                <FaLock />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#15305b] hover:bg-[#0e2243] text-white py-3 px-4 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Sign In <FaArrowRight className="text-xs" />
              </>
            )}
          </button>
        </form>

        {/* Navigation back */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            New to DiaLabSHM?{" "}
            <Link
              href="/register"
              className="text-[#15305b] dark:text-amber-400 font-bold hover:underline"
            >
              Create an Account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
