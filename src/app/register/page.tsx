"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import { FaUser, FaEnvelope, FaLock, FaCalendarAlt, FaBriefcase, FaAlignLeft, FaArrowRight } from "react-icons/fa";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { showNotification } = useNotification();

  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    email: "",
    password: "",
    age: "",
    experience: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const { name, fullName, email, password, age, experience, description } = formData;

    // Simple frontend validation
    if (!name.trim() || !fullName.trim() || !email.trim() || !password || !age || !experience.trim() || !description.trim()) {
      setError("Please fill out all fields.");
      setIsSubmitting(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setIsSubmitting(false);
      return;
    }

    if (isNaN(Number(age)) || Number(age) <= 0) {
      setError("Please enter a valid age.");
      setIsSubmitting(false);
      return;
    }

    const result = await register({
      name: name.trim(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      age: Number(age),
      experience: experience.trim(),
      description: description.trim(),
    });

    setIsSubmitting(false);

    if (result.success) {
      router.push("/");
    } else {
      setError(result.error || "An error occurred during registration.");
      showNotification(result.error || "Registration failed.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#090e1a] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors duration-300 font-sans">
      <div className="max-w-xl w-full space-y-8 bg-white dark:bg-[#0f172a]/80 dark:backdrop-blur-md p-8 md:p-10 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl transition-all duration-300 animate-slideIn">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#15305b] dark:text-white tracking-tight">
            Create an Account
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Join DiaLabSHM to access CVD Diamond technology profiles and subscriptions.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg font-medium text-center animate-pulse">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                  <FaUser />
                </div>
                <input
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="johndoe"
                  className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
                />
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                  <FaUser />
                </div>
                <input
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
                />
              </div>
            </div>
            
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Age */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Age
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                  <FaCalendarAlt />
                </div>
                <input
                  name="age"
                  type="number"
                  required
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="28"
                  min="1"
                  className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
                />
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                Experience
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                  <FaBriefcase />
                </div>
                <input
                  name="experience"
                  type="text"
                  required
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="5 years in CVD Research"
                  className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
                />
              </div>
            </div>
            
          </div>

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
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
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
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
              Professional Description
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                <FaAlignLeft />
              </div>
              <textarea
                name="description"
                required
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Brief summary of your work or interest in lab-grown technical diamonds..."
                className="pl-9 pr-3 py-2 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-800 dark:text-white transition-colors resize-none"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#15305b] hover:bg-[#0e2243] text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Register Account <FaArrowRight className="text-xs" />
              </>
            )}
          </button>
        </form>

        {/* Navigation back */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#15305b] dark:text-amber-400 font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
