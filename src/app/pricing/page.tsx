"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { FaCheck, FaInfoCircle, FaTag, FaGem, FaBuilding, FaCrown } from "react-icons/fa";

export default function PricingPage() {
  const { isLoggedIn, user } = useAuth();

  const packages = [
    {
      id: "basic",
      name: "Basic Plan",
      price: "$49",
      period: "month",
      icon: <FaGem className="text-sky-500 text-3xl" />,
      colorClass: "border-slate-100 dark:border-slate-800 hover:border-sky-500/50",
      accentBg: "bg-sky-500/10 text-sky-500 dark:text-sky-400",
      badge: null,
      description: "Ideal for individual labs starting with single crystal parameters and standard materials.",
      features: [
        "Access to basic single crystal material catalog",
        "Download technical sheets & structural reports",
        "Standard email technical support",
        "1 simulated reactor interface slot",
        "Standard priority material shipping",
      ],
    },
    {
      id: "standard",
      name: "Standard Plan",
      price: "$99",
      period: "month",
      icon: <FaBuilding className="text-amber-500 text-3xl" />,
      colorClass: "border-slate-100 dark:border-amber-500/30 hover:border-amber-500/70 scale-100 lg:scale-105 shadow-xl relative",
      accentBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
      badge: "Most Popular",
      description: "Perfect for research groups and mid-size jewelers requiring thermal grade CVD products.",
      features: [
        "Access to seed crystals & thermal grade materials",
        "Advanced single crystal growth reports",
        "24/7 Priority email & telephone support",
        "3 simulated reactor interface slots",
        "Faster 3-day priority material shipping",
        "Custom dome tweeters design previewer",
      ],
    },
    {
      id: "premium",
      name: "Premium Plan",
      price: "$249",
      period: "month",
      icon: <FaCrown className="text-purple-500 text-3xl" />,
      colorClass: "border-slate-100 dark:border-slate-800 hover:border-purple-500/50",
      accentBg: "bg-purple-500/10 text-purple-500 dark:text-purple-400",
      badge: "Enterprise",
      description: "Complete access to full CVD diamond window fabrication and quantum grade engineering.",
      features: [
        "Unrestricted access to all grade materials",
        "Quantum material & optical grade fabrication",
        "1-on-1 consultation with CVD lead engineers",
        "Unlimited reactor interface slots",
        "Free global express shipping",
        "Custom mechanical grade modeling",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#090e1a] py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#15305b]/10 dark:bg-amber-500/15 text-[#15305b] dark:text-amber-400 uppercase tracking-wider">
            <FaTag className="text-[10px]" /> Pricing & Subscriptions
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#15305b] dark:text-white tracking-tight leading-none">
            Empower Your Growth with CVD Diamond Plans
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Select the technical parameters, reactor simulator capacity, and priority delivery grade that fits your lab. No live payment needed (sandbox testing).
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch max-w-6xl mx-auto px-2">
          {packages.map((pkg, idx) => {
            // Determine button label and link based on auth context
            let btnLabel = `Get Started with ${pkg.name}`;
            let btnHref = `/checkout?package=${pkg.id}`;
            let isBtnDisabled = false;
            let btnClass = "bg-[#15305b] hover:bg-[#0e2243] text-white shadow-md hover:shadow-lg";

            if (user?.role === "admin") {
              btnLabel = "Disabled for Admins";
              isBtnDisabled = true;
              btnClass = "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed";
            } else if (isLoggedIn && user?.subscription) {
              const currentPkg = user.subscription.package;
              const status = user.subscription.status;

              if (currentPkg === pkg.id) {
                if (status === "seized") {
                  btnLabel = "Package Suspended";
                  isBtnDisabled = true;
                  btnClass = "bg-red-500/20 text-red-500 dark:text-red-400 border border-red-500/30 cursor-not-allowed";
                } else {
                  btnLabel = "Active Subscription";
                  isBtnDisabled = true;
                  btnClass = "bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/30 cursor-not-allowed";
                }
              } else {
                // Changing/upgrading plans
                btnLabel = `Switch to ${pkg.name}`;
              }
            } else if (!isLoggedIn) {
              btnHref = `/login?redirect=/pricing`;
            }

            return (
              <div
                key={idx}
                className={`bg-white dark:bg-[#0f172a]/70 dark:backdrop-blur-md p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${pkg.colorClass} group`}
              >
                {pkg.badge && (
                  <span className="absolute top-4 right-4 bg-amber-500 text-slate-900 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full shadow">
                    {pkg.badge}
                  </span>
                )}

                <div className="space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${pkg.accentBg}`}>
                      {pkg.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#15305b] dark:text-white group-hover:text-amber-500 transition-colors">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-slate-400">CVD Material Tier</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[60px]">
                    {pkg.description}
                  </p>

                  {/* Pricing */}
                  <div className="flex items-baseline text-slate-800 dark:text-white">
                    <span className="text-4xl font-extrabold tracking-tight">{pkg.price}</span>
                    <span className="ml-1 text-sm font-semibold text-slate-400">/{pkg.period}</span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-100 dark:border-slate-800/80 my-4" />

                  {/* Features */}
                  <ul className="space-y-3.5">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-normal">
                        <FaCheck className="text-amber-500 flex-shrink-0 text-[10px] mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button CTA */}
                <div className="mt-8 pt-4">
                  {isBtnDisabled ? (
                    <button
                      disabled
                      className={`w-full py-3 px-4 rounded-xl text-sm font-semibold text-center select-none ${btnClass}`}
                    >
                      {btnLabel}
                    </button>
                  ) : (
                    <Link
                      href={btnHref}
                      className={`block w-full py-3 px-4 rounded-xl text-sm font-semibold text-center transition-all ${btnClass}`}
                    >
                      {btnLabel}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Alert */}
        <div className="max-w-2xl mx-auto mt-12 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3 text-slate-600 dark:text-slate-300 text-xs">
          <FaInfoCircle className="text-amber-500 flex-shrink-0 text-lg mt-0.5" />
          <p className="leading-relaxed">
            <strong>Sandbox Mode Enabled:</strong> The checkout system is currently running in test sandbox mode. Your card data is only verified for structure and stored mock-style in our secure backend database without live payment processing.
          </p>
        </div>

      </div>
    </div>
  );
}
