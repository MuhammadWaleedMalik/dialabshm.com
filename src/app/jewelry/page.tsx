// src/app/jewelry/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaChevronRight, FaGem, FaSearch } from "react-icons/fa";

function JewelryCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [inquiryProduct, setInquiryProduct] = useState<any | null>(null);

  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const categories = ["all", "ring", "necklace", "earring", "bracelet"];
  const metals = ["All", "18K White Gold", "18K Yellow Gold", "Platinum"];
  const styles = ["All", "Solitaire", "Halo", "Vintage", "Classic Prong"];

  // Seed jewelry data
  const jewelryList = [
    {
      id: "J501",
      category: "ring",
      title: "CVD Oval Solitaire Ring",
      metal: "Platinum",
      style: "Solitaire",
      centerCarat: 1.5,
      desc: "An elegant oval CVD lab-grown diamond set on a sleek platinum band.",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "J502",
      category: "ring",
      title: "Round Halo Diamond Ring",
      metal: "18K White Gold",
      style: "Halo",
      centerCarat: 2.0,
      desc: "Brilliant round-cut center stone surrounded by a pavé diamond halo.",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "J503",
      category: "necklace",
      title: "Classic CVD Pear Pendant",
      metal: "18K Yellow Gold",
      style: "Classic Prong",
      centerCarat: 1.2,
      desc: "Delicate pear-cut CVD solitaire pendant hanging from an 18K gold chain.",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "J504",
      category: "earring",
      title: "Emerald-Cut Diamond Studs",
      metal: "Platinum",
      style: "Classic Prong",
      centerCarat: 2.4, // Total carat weight
      desc: "Matching pair of emerald-cut lab diamonds in minimalist platinum settings.",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "J505",
      category: "bracelet",
      title: "Classic CVD Tennis Bracelet",
      metal: "18K White Gold",
      style: "Classic Prong",
      centerCarat: 8.5, // Total carat weight
      desc: "A continuous row of matching round brilliant CVD diamonds.",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "J506",
      category: "ring",
      title: "Vintage Emerald Cut Ring",
      metal: "18K Yellow Gold",
      style: "Vintage",
      centerCarat: 1.75,
      desc: "Sophisticated emerald-cut diamond in a vintage milgrain yellow gold setting.",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=350&auto=format&fit=crop",
    },
  ];

  const filteredJewelry = jewelryList.filter((j) => {
    if (activeCategory !== "all" && j.category !== activeCategory) return false;
    if (selectedMetal !== "All" && j.metal !== selectedMetal) return false;
    if (selectedStyle !== "All" && j.style !== selectedStyle) return false;
    return true;
  });

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Quotation request sent for: ${inquiryProduct.title} (Ref: ${inquiryProduct.id}). Our jewelry specialist will contact you.`);
    setInquiryProduct(null);
  };

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Fine Jewelry
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Lab-Grown Diamond Jewelry
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Discover exquisite rings, pendants, earrings, and tennis bracelets. Designed in-house, pairing high-purity CVD diamonds with recycled precious metals.
          </p>
        </div>

        {/* Category Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                router.push(`/jewelry?category=${cat}`);
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary font-bold shadow"
                  : "bg-white dark:bg-[#0f172a] text-slate-600 dark:text-slate-350 border border-slate-100 dark:border-slate-850 hover:bg-slate-50"
              }`}
            >
              {cat === "all" ? "All Collections" : `${cat}s`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filters Column */}
          <div className="lg:col-span-3 bg-white dark:bg-[#0f172a] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-md">
            <h3 className="text-sm font-bold text-[#15305b] dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
              Filters
            </h3>

            <div className="space-y-6">
              {/* Metal */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Metal Type</label>
                <div className="flex flex-col gap-2">
                  {metals.map((m) => (
                    <label key={m} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-350 cursor-pointer">
                      <input
                        type="radio"
                        name="metal"
                        checked={selectedMetal === m}
                        onChange={() => setSelectedMetal(m)}
                        className="accent-[#15305b] dark:accent-accent"
                      />
                      <span>{m}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Style */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Setting Style</label>
                <div className="flex flex-col gap-2">
                  {styles.map((s) => (
                    <label key={s} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-350 cursor-pointer">
                      <input
                        type="radio"
                        name="style"
                        checked={selectedStyle === s}
                        onChange={() => setSelectedStyle(s)}
                        className="accent-[#15305b] dark:accent-accent"
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedMetal("All");
                  setSelectedStyle("All");
                }}
                className="w-full border border-slate-200 dark:border-slate-800 text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Jewelry Showcase Grid */}
          <div className="lg:col-span-9">
            {filteredJewelry.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md">
                <p className="text-sm text-slate-500">No jewelry designs matching this specification.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredJewelry.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#0f172a]/90 text-[10px] font-bold px-2.5 py-1 rounded-full shadow text-slate-800 dark:text-white uppercase tracking-wider">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow justify-between">
                      <div>
                        <h4 className="font-extrabold text-[#15305b] dark:text-white text-lg mb-2">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mb-4">
                          {item.desc}
                        </p>

                        {/* Specs grid */}
                        <div className="grid grid-cols-2 gap-y-1.5 border-t border-slate-50 dark:border-slate-800/80 pt-3.5 mb-6 text-[11px] text-slate-500 font-semibold uppercase">
                          <div className="flex flex-col">
                            <span className="text-[9px] text-slate-400">Metal:</span>
                            <span className="text-slate-800 dark:text-slate-200 mt-0.5">{item.metal}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] text-slate-400">Setting:</span>
                            <span className="text-slate-800 dark:text-slate-200 mt-0.5">{item.style}</span>
                          </div>
                          <div className="flex flex-col mt-2">
                            <span className="text-[9px] text-slate-400">Center Stone:</span>
                            <span className="text-slate-800 dark:text-slate-200 mt-0.5">{item.centerCarat} ct</span>
                          </div>
                          <div className="flex flex-col mt-2">
                            <span className="text-[9px] text-slate-400">Diamond origin:</span>
                            <span className="text-slate-800 dark:text-slate-200 mt-0.5">CVD Growth</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setInquiryProduct(item)}
                        className="w-full bg-[#15305b] hover:bg-[#0e2243] text-white font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer text-center"
                      >
                        Request Specification Quote
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Dialog */}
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
                <FaGem className="text-accent" /> Inquiry Builder
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Request pricing for {inquiryProduct.title} (Ref: {inquiryProduct.id}). You can adjust precious metal or diamond sizes.
              </p>

              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Metal Type</label>
                    <select className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent">
                      <option>{inquiryProduct.metal}</option>
                      <option>18K White Gold</option>
                      <option>18K Yellow Gold</option>
                      <option>18K Rose Gold</option>
                      <option>Platinum</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Center Diamond (ct)</label>
                    <select className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent">
                      <option>{inquiryProduct.centerCarat} Carat</option>
                      <option>1.00 Carat</option>
                      <option>1.50 Carat</option>
                      <option>2.00 Carat</option>
                      <option>3.00 Carat+</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="jewel-name" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    id="jewel-name"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="jewel-email" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    id="jewel-email"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div className="flex gap-2.5 pt-4">
                  <button
                    type="button"
                    onClick={() => setInquiryProduct(null)}
                    className="w-1/2 border border-slate-200 dark:border-slate-800 py-2.5 rounded text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e293b]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-[#15305b] hover:bg-[#0e2243] text-white py-2.5 rounded text-xs font-bold shadow"
                  >
                    Send Quote Request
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

export default function Jewelry() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#15305b]"></div>
      </div>
    }>
      <JewelryCatalogContent />
    </Suspense>
  );
}
