// src/app/equipment/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaCogs, FaTools, FaCheckCircle, FaChevronRight } from "react-icons/fa";

function EquipmentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const typeParam = searchParams.get("type") || "reactor";

  const [activeTab, setActiveTab] = useState(typeParam);
  const [inquiryProduct, setInquiryProduct] = useState<any | null>(null);

  useEffect(() => {
    setActiveTab(typeParam);
  }, [typeParam]);

  const items = [
    {
      id: "reactor",
      title: "MPCVD Diamond Deposition Reactor",
      desc: "Industrial microwave plasma chemical vapor deposition reactors developed and continuously upgraded by DiaLabSHM. Features high microwave power densities and uniform heating configurations for high-rate single-crystal diamond growth.",
      specs: [
        { label: "Microwave Frequency", val: "2.45 GHz ± 20 MHz" },
        { label: "Microwave Power Supply", val: "6.0 kW or 10 kW (solid-state/magnetron)" },
        { label: "Substrate Stage Size", val: "Ø 2-inch to Ø 4-inch" },
        { label: "Vacuum Leak Rate", val: "< 1.0 x 10⁻⁹ Pa·m³/s" },
        { label: "Stage Temperature Range", val: "700°C - 1200°C" },
        { label: "Gases Supported", val: "CH4, H2, O2, N2, B2H6" },
      ],
      upgrades: [
        "Automatic resonance tuning and plasma stability controls",
        "Dual-color infrared pyrometer for real-time substrate reading",
        "Safety interlocks for gas leaks, cooling water failure, and vacuum loss",
      ],
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "laser",
      title: "Precision Laser Diamond Slicing Machine",
      desc: "High-speed laser cutting saw designed specifically for slicing diamond substrates, rough crystals, and seed plates. Operates with sub-micron positioning resolution and negligible kerf loss.",
      specs: [
        { label: "Laser Source Type", val: "Q-switched Diode Pumped Solid State (DPSS)" },
        { label: "Wavelength", val: "532 nm (Green) or 1064 nm (Infrared)" },
        { label: "Kerf Width", val: "< 40 µm (optimized kerf loss)" },
        { label: "XY Axis Travel Range", val: "150 mm x 150 mm" },
        { label: "Positioning Accuracy", val: "± 1.0 µm" },
        { label: "Supported Cuts", val: "Parallel slicing, pie cutting, ring coring" },
      ],
      upgrades: [
        "Integrated CCD microscopic camera alignment system",
        "Water-cooled optical pathway for continuous 24/7 cutting operations",
        "Optimized slicing software with automatic CAD import capabilities",
      ],
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=350&auto=format&fit=crop",
    },
  ];

  const currentItem = items.find((item) => item.id === activeTab) || items[0];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Quotation request sent for: ${currentItem.title}. An equipment engineer will email specifications.`);
    setInquiryProduct(null);
  };

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Industrial Systems
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Diamond Growth & Processing Equipment
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            DiaLabSHM designs, tests, and manufactures proprietary MPCVD reactors and laser cutting machinery for lab-grown diamond production facilities.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center border-b border-slate-200 dark:border-slate-850 mb-10">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => {
                setActiveTab(it.id);
                router.push(`/equipment?type=${it.id}`);
              }}
              className={`px-8 py-3.5 text-sm font-extrabold border-b-2 transition-all cursor-pointer ${
                activeTab === it.id
                  ? "border-[#15305b] dark:border-accent text-[#15305b] dark:text-accent"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              {it.title.split(" ")[0]} Systems {/* Short title */}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Image & Basic Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="h-72 overflow-hidden rounded-3xl relative">
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#15305b]/90 text-white w-12 h-12 rounded-full flex items-center justify-center shadow">
                <FaCogs className="text-xl" />
              </div>
            </div>
            
            <h2 className="text-2xl font-black text-[#15305b] dark:text-white">
              {currentItem.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-450 leading-relaxed">
              {currentItem.desc}
            </p>

            <button
              onClick={() => setInquiryProduct(currentItem)}
              className="bg-[#15305b] hover:bg-[#0e2243] text-white px-8 py-3.5 rounded-xl text-xs font-bold transition-all shadow hover:shadow-lg inline-block w-full text-center"
            >
              Request Custom System Quotation
            </button>
          </div>

          {/* Column 2: Specs & System Features */}
          <div className="lg:col-span-7 space-y-8 bg-white dark:bg-[#0f172a] rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-md">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-50 dark:border-slate-850 pb-2">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentItem.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex justify-between items-center p-3.5 bg-slate-50/70 dark:bg-[#111827]/40 rounded-xl text-xs"
                  >
                    <span className="font-semibold text-slate-500">{spec.label}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-50 dark:border-slate-850 pb-2">
                Upgradable Options & Controls
              </h3>
              <div className="space-y-3.5">
                {currentItem.upgrades.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                    <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Custom inquiry modal for hardware */}
        {inquiryProduct && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-[#0f172a] rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-100 dark:border-slate-800 relative">
              <button
                onClick={() => setInquiryProduct(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-sm cursor-pointer"
              >
                ✕
              </button>

              <h3 className="text-lg font-bold text-[#15305b] dark:text-white mb-2 flex items-center gap-1.5">
                <FaTools className="text-accent" /> Equipment Quote
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Request specifications layout for: {currentItem.title}
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="eq-name" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Contact Person *</label>
                  <input
                    type="text"
                    id="eq-name"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="eq-email" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Corporate Email *</label>
                  <input
                    type="email"
                    id="eq-email"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Required Upgrades / Gas config</label>
                  <textarea
                    rows={3}
                    placeholder="Describe specific gas distribution panel needs or microwave power configurations..."
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2.5 pt-4">
                  <button
                    type="button"
                    onClick={() => setInquiryProduct(null)}
                    className="w-1/2 border border-slate-200 dark:border-slate-800 py-2.5 rounded text-xs font-bold text-slate-650 dark:text-slate-400 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-[#15305b] hover:bg-[#0e2243] text-white py-2.5 rounded text-xs font-bold shadow"
                  >
                    Send RFQ
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function Equipment() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#15305b]"></div>
      </div>
    }>
      <EquipmentContent />
    </Suspense>
  );
}
