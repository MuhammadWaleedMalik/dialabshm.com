"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import { FaCreditCard, FaLock, FaCheckCircle, FaUser, FaCalendar, FaKey, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { showNotification } = useNotification();

  const selectedPackage = searchParams.get("package");

  // Validate package selection
  const validPackages = ["basic", "standard", "premium"];
  const isValid = selectedPackage && validPackages.includes(selectedPackage);

  const packageMeta: Record<string, { name: string; price: string }> = {
    basic: { name: "Basic Plan", price: "$49/mo" },
    standard: { name: "Standard Plan", price: "$99/mo" },
    premium: { name: "Premium Plan", price: "$249/mo" },
  };

  const [formData, setFormData] = useState({
    nameOnCard: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<"form" | "loading" | "success">("form");
  const [error, setError] = useState<string | null>(null);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Format card number to 16 digits with spaces: XXXX XXXX XXXX XXXX
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 16) val = val.substring(0, 16);
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts: string[] = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setFormData((prev) => ({ ...prev, cardNumber: parts.join(" ") }));
    } else {
      setFormData((prev) => ({ ...prev, cardNumber: val }));
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Format expiry to MM/YY
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 4) val = val.substring(0, 4);
    if (val.length >= 3) {
      setFormData((prev) => ({
        ...prev,
        expiry: `${val.substring(0, 2)}/${val.substring(2, 4)}`,
      }));
    } else {
      setFormData((prev) => ({ ...prev, expiry: val }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { nameOnCard, cardNumber, expiry, cvc } = formData;

    if (!nameOnCard.trim() || !cardNumber.trim() || !expiry.trim() || !cvc.trim()) {
      setError("Please complete all card details.");
      return;
    }

    // Card format checks
    const rawCard = cardNumber.replace(/\s/g, "");
    if (rawCard.length < 16) {
      setError("Invalid card number. Must be 16 digits.");
      return;
    }

    if (expiry.length < 5) {
      setError("Invalid expiry date. Must be MM/YY.");
      return;
    }

    if (cvc.length < 3) {
      setError("Invalid CVV. Must be 3 digits.");
      return;
    }

    setIsSubmitting(true);
    setStep("loading");

    try {
      const res = await fetch("/api/user/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package: selectedPackage,
          cardDetails: {
            cardNumber: rawCard,
            expiry,
            cvc,
            nameOnCard,
          },
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStep("success");
        await refreshUser(); // Update user sub state in Context
        showNotification(`Payment successful! Subscribed to ${packageMeta[selectedPackage!].name}!`, "success");
      } else {
        setStep("form");
        setError(data.error || "Payment processing failed.");
        showNotification(data.error || "Payment failed.", "error");
      }
    } catch (err) {
      setStep("form");
      setError("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isValid) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#090e1a] py-16 px-4 flex items-center justify-center font-sans">
        <div className="max-w-md w-full bg-white dark:bg-[#0f172a] p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500 text-2xl mb-4">
            ✕
          </div>
          <h2 className="text-xl font-bold text-[#15305b] dark:text-white">Invalid Selection</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6">
            No valid subscription package was selected. Please choose a package first.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 bg-[#15305b] hover:bg-[#0e2243] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow"
          >
            <FaArrowLeft className="text-xs" /> Back to Pricing
          </Link>
        </div>
      </div>
    );
  }

  const selectedPkgMeta = packageMeta[selectedPackage!];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#090e1a] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans transition-colors duration-300">
      <div className="max-w-xl w-full bg-white dark:bg-[#0f172a]/80 dark:backdrop-blur-md p-8 md:p-10 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl transition-all duration-300 animate-slideIn">
        
        {step === "form" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-6">
              <Link href="/pricing" className="text-slate-400 hover:text-[#15305b] dark:hover:text-amber-400 transition-colors flex items-center gap-1 text-xs font-semibold">
                <FaArrowLeft /> Back
              </Link>
              <h2 className="text-xl font-extrabold text-[#15305b] dark:text-white flex items-center gap-2">
                <FaCreditCard className="text-amber-500 text-sm" /> Secure Checkout
              </h2>
            </div>

            {/* Package Summary Box */}
            <div className="bg-[#15305b]/5 dark:bg-amber-500/5 border border-[#15305b]/10 dark:border-amber-500/10 p-4 rounded-xl flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Subscribing to</p>
                <h4 className="text-base font-bold text-[#15305b] dark:text-white capitalize">{selectedPkgMeta.name}</h4>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Amount Due</p>
                <h4 className="text-lg font-black text-amber-500">{selectedPkgMeta.price}</h4>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg font-medium text-center mb-5 animate-pulse">
                {error}
              </div>
            )}

            {/* Payment form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name on card */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                  Name on Card
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                    <FaUser />
                  </div>
                  <input
                    name="nameOnCard"
                    type="text"
                    required
                    value={formData.nameOnCard}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                  />
                </div>
              </div>

              {/* Card Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                  Card Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                    <FaCreditCard />
                  </div>
                  <input
                    name="cardNumber"
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="4111 2222 3333 4444"
                    className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Expiry Date */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Expiry Date
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                      <FaCalendar />
                    </div>
                    <input
                      name="expiry"
                      type="text"
                      required
                      value={formData.expiry}
                      onChange={handleExpiryChange}
                      placeholder="MM/YY"
                      className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                    />
                  </div>
                </div>

                {/* CVV */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    CVC / CVV
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 text-xs">
                      <FaKey />
                    </div>
                    <input
                      name="cvc"
                      type="text"
                      maxLength={3}
                      required
                      value={formData.cvc}
                      onChange={handleChange}
                      placeholder="123"
                      className="pl-9 pr-3 py-2.5 w-full text-sm bg-slate-50 dark:bg-[#090e1a] border border-slate-200 dark:border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-slate-888 dark:text-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#15305b] hover:bg-[#0e2243] text-white py-3 px-4 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <FaLock className="text-xs text-amber-500" /> Authorize & Pay {selectedPkgMeta.price}
              </button>
            </form>
          </>
        )}

        {/* Loading payment progress */}
        {step === "loading" && (
          <div className="text-center py-12 space-y-6">
            <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-[#15305b] dark:text-white">Processing Transaction</h3>
              <p className="text-xs text-slate-400 mt-1 animate-pulse">
                Authorizing card parameters and logging subscription to the database...
              </p>
            </div>
          </div>
        )}

        {/* Success checkmark and info */}
        {step === "success" && (
          <div className="text-center py-8 space-y-6 animate-fadeIn">
            <FaCheckCircle className="text-green-500 text-6xl mx-auto" />
            <div>
              <h3 className="text-2xl font-extrabold text-[#15305b] dark:text-white">Purchase Successful!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Thank you, <strong>{user?.fullName}</strong>. Your CVD Technical Plan is now active.
              </p>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <Link
                href="/pricing"
                className="bg-[#15305b] hover:bg-[#0e2243] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow"
              >
                Go to Subscriptions
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#090e1a]">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">Loading Form...</p>
          </div>
        </div>
      }>
        <CheckoutContent />
      </Suspense>
    </ProtectedRoute>
  );
}
