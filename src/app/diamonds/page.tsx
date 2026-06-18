// src/app/diamonds/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaFilter, FaGem, FaSearch, FaInfoCircle, FaFileContract } from "react-icons/fa";

// Component that handles reading query search params
function DiamondsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const typeParam = searchParams.get("type") || "polished";

  const [activeTab, setActiveTab] = useState(typeParam);
  const [selectedShape, setSelectedShape] = useState("All");
  const [selectedColor, setSelectedColor] = useState("All");
  const [selectedClarity, setSelectedClarity] = useState("All");
  const [caratRange, setCaratRange] = useState(1.5);

  const [inquiryModal, setInquiryModal] = useState<any | null>(null);

  useEffect(() => {
    setActiveTab(typeParam);
  }, [typeParam]);

  const shapes = ["All", "Round", "Oval", "Emerald", "Radiant", "Cushion", "Pear"];
  const colors = ["All", "D", "E", "F", "G", "Fancy Yellow", "Fancy Pink"];
  const clarities = ["All", "FL", "IF", "VVS1", "VVS2", "VS1", "VS2"];

  // Seed diamond data
  const diamonds = [
    // Polished CVD Diamonds
    { id: "P101", type: "polished", shape: "Round", carat: 1.05, color: "D", clarity: "VVS1", cut: "Excellent", cert: "IGI", certificateNo: "LG60238123" },
    { id: "P102", type: "polished", shape: "Oval", carat: 1.82, color: "E", clarity: "VS1", cut: "Excellent", cert: "GIA", certificateNo: "LG59401292" },
    { id: "P103", type: "polished", shape: "Emerald", carat: 2.15, color: "F", clarity: "IF", cut: "Excellent", cert: "IGI", certificateNo: "LG61298471" },
    { id: "P104", type: "polished", shape: "Radiant", carat: 3.42, color: "G", clarity: "VVS2", cut: "Ideal", cert: "IGI", certificateNo: "LG60810293" },
    { id: "P105", type: "polished", shape: "Cushion", carat: 1.51, color: "Fancy Pink", clarity: "VS2", cut: "Excellent", cert: "GIA", certificateNo: "LG58291039" },
    { id: "P106", type: "polished", shape: "Round", carat: 2.02, color: "D", clarity: "VVS2", cut: "Ideal", cert: "IGI", certificateNo: "LG61129482" },
    { id: "P107", type: "polished", shape: "Pear", carat: 1.25, color: "Fancy Yellow", clarity: "VVS1", cut: "Excellent", cert: "IGI", certificateNo: "LG59203941" },

    // Rough CVD Diamonds
    { id: "R201", type: "rough", shape: "Plate Crystal", carat: 4.5, color: "D-E", clarity: "VVS Grade", cut: "Laser Sawn Edge", cert: "DiaLab Certified", certificateNo: "DL-R901" },
    { id: "R202", type: "rough", shape: "Cube Block", carat: 8.2, color: "F-G", clarity: "VS Grade", cut: "As-Grown Rough", cert: "DiaLab Certified", certificateNo: "DL-R902" },
    { id: "R203", type: "rough", shape: "Plate Crystal", carat: 2.1, color: "Fancy Pink", clarity: "VVS Grade", cut: "Laser Sawn Edge", cert: "DiaLab Certified", certificateNo: "DL-R903" },
    { id: "R204", type: "rough", shape: "Cube Block", carat: 12.5, color: "D-E", clarity: "VVS Grade", cut: "As-Grown Rough", cert: "DiaLab Certified", certificateNo: "DL-R904" },
    { id: "R205", type: "rough", shape: "Plate Crystal", carat: 5.8, color: "Fancy Yellow", clarity: "VS Grade", cut: "Laser Sawn Edge", cert: "DiaLab Certified", certificateNo: "DL-R905" },
  ];

  const filteredDiamonds = diamonds.filter((d) => {
    if (d.type !== activeTab) return false;
    if (selectedShape !== "All" && d.shape !== selectedShape && !d.shape.includes(selectedShape)) return false;
    if (selectedColor !== "All" && d.color !== selectedColor && !d.color.includes(selectedColor)) return false;
    if (selectedClarity !== "All" && d.clarity !== selectedClarity && !d.clarity.includes(selectedClarity)) return false;
    if (d.carat > caratRange * 4) return false; // Simple range check scale
    return true;
  });

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Inquiry request submitted for Diamond Ref: ${inquiryModal.id}. Our regional manager will email quote details.`);
    setInquiryModal(null);
  };

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Inventory & Selection
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            CVD Lab-Grown Diamonds
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Browse our certified polished stock and raw as-grown CVD plate crystals. Filter specifications to locate the perfect stones for jewelry creations or research.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center border-b border-slate-200 dark:border-slate-850 mb-8">
          <button
            onClick={() => {
              setActiveTab("polished");
              router.push("/diamonds?type=polished");
            }}
            className={`px-8 py-3.5 text-sm font-extrabold border-b-2 transition-all cursor-pointer ${
              activeTab === "polished"
                ? "border-[#15305b] dark:border-accent text-[#15305b] dark:text-accent"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Polished Diamonds
          </button>
          <button
            onClick={() => {
              setActiveTab("rough");
              router.push("/diamonds?type=rough");
            }}
            className={`px-8 py-3.5 text-sm font-extrabold border-b-2 transition-all cursor-pointer ${
              activeTab === "rough"
                ? "border-[#15305b] dark:border-accent text-[#15305b] dark:text-accent"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Rough CVD Plate Crystals
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filters Bar */}
          <div className="lg:col-span-3 bg-white dark:bg-[#0f172a] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-md">
            <h3 className="text-sm font-bold text-[#15305b] dark:text-white flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
              <FaFilter /> Specify Filters
            </h3>

            <div className="space-y-6">
              {/* Shape */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Shape</label>
                <div className="flex flex-wrap gap-1.5">
                  {shapes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedShape(s)}
                      className={`text-xs px-3 py-1.5 rounded transition-all cursor-pointer ${
                        selectedShape === s
                          ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary font-semibold"
                          : "bg-slate-50 dark:bg-[#1e293b] text-slate-600 dark:text-slate-350 hover:bg-slate-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Color Grade</label>
                <div className="flex flex-wrap gap-1.5">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`text-xs px-2.5 py-1.5 rounded transition-all cursor-pointer ${
                        selectedColor === c
                          ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary font-semibold"
                          : "bg-slate-50 dark:bg-[#1e293b] text-slate-600 dark:text-slate-350 hover:bg-slate-100"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clarity */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Clarity Grade</label>
                <div className="flex flex-wrap gap-1.5">
                  {clarities.map((cl) => (
                    <button
                      key={cl}
                      onClick={() => setSelectedClarity(cl)}
                      className={`text-xs px-2.5 py-1.5 rounded transition-all cursor-pointer ${
                        selectedClarity === cl
                          ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary font-semibold"
                          : "bg-slate-50 dark:bg-[#1e293b] text-slate-600 dark:text-slate-350 hover:bg-slate-100"
                      }`}
                    >
                      {cl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Carat Limit Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span>Max Carat Size</span>
                  <span className="text-[#15305b] dark:text-accent font-extrabold">{(caratRange * 4).toFixed(2)} ct</span>
                </div>
                <input
                  type="range"
                  min="0.25"
                  max="5"
                  step="0.05"
                  value={caratRange}
                  onChange={(e) => setCaratRange(parseFloat(e.target.value))}
                  className="w-full accent-[#15305b] dark:accent-accent cursor-pointer"
                />
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedShape("All");
                  setSelectedColor("All");
                  setSelectedClarity("All");
                  setCaratRange(1.5);
                }}
                className="w-full border border-slate-200 dark:border-slate-800 hover:border-slate-400 text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Catalog Listing */}
          <div className="lg:col-span-9">
            {filteredDiamonds.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md">
                <FaGem className="text-4xl text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-700 dark:text-slate-300">No diamonds matching filter spec</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Try resetting filters or contact our sales office for custom allocations.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDiamonds.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Row: Ref & Certificate */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs text-slate-400 font-bold uppercase">Ref: {d.id}</span>
                        <span className="text-[10px] bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded flex items-center gap-1">
                          <FaFileContract className="text-[9px]" /> {d.cert}
                        </span>
                      </div>

                      {/* Icon & Title info */}
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-full bg-[#15305b]/5 dark:bg-accent/5 flex items-center justify-center text-primary dark:text-accent">
                          <FaGem className="text-lg" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-[#15305b] dark:text-white text-base">
                            {d.carat} ct {d.shape}
                          </h4>
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest">{d.cut}</span>
                        </div>
                      </div>

                      {/* Specs List */}
                      <div className="grid grid-cols-2 gap-y-2 border-t border-slate-50 dark:border-slate-800/80 pt-4 mb-6 text-xs text-slate-600 dark:text-slate-450 font-medium">
                        <div className="flex justify-between pr-4 border-r border-slate-100 dark:border-slate-800/60">
                          <span>Color:</span>
                          <span className="font-bold text-slate-900 dark:text-slate-200">{d.color}</span>
                        </div>
                        <div className="flex justify-between pl-4">
                          <span>Clarity:</span>
                          <span className="font-bold text-slate-900 dark:text-slate-200">{d.clarity}</span>
                        </div>
                        <div className="flex justify-between pr-4 border-r border-slate-100 dark:border-slate-800/60 pt-2 border-t border-slate-50 dark:border-slate-800/40">
                          <span>Cert Code:</span>
                          <span className="font-mono text-[10px] font-semibold text-slate-900 dark:text-slate-200">{d.certificateNo}</span>
                        </div>
                        <div className="flex justify-between pl-4 pt-2 border-t border-slate-50 dark:border-slate-800/40">
                          <span>Origin:</span>
                          <span className="text-[10px] font-bold text-slate-900 dark:text-slate-200">100% CVD Lab</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setInquiryModal(d)}
                      className="w-full bg-[#15305b] hover:bg-[#0e2243] dark:bg-transparent dark:border dark:border-accent dark:hover:bg-accent dark:hover:text-primary text-white dark:text-accent font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
                    >
                      Request Quotation
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Dialog */}
        {inquiryModal && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-[#0f172a] rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-100 dark:border-slate-800 relative">
              <button
                onClick={() => setInquiryModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-sm cursor-pointer"
              >
                ✕
              </button>
              
              <h3 className="text-lg font-bold text-[#15305b] dark:text-white mb-2 flex items-center gap-2">
                <FaGem className="text-accent" /> Quote Request
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Request trade pricing for Ref {inquiryModal.id}: {inquiryModal.carat} Carat {inquiryModal.shape} diamond ({inquiryModal.color} Color, {inquiryModal.clarity} Clarity).
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="modal-name" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    id="modal-name"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                    required
                    placeholder="e.g. Alice Green"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="modal-email" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    id="modal-email"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                    required
                    placeholder="e.g. alice@jewelry.com"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="modal-qty" className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Order Quantity *</label>
                  <input
                    type="text"
                    id="modal-qty"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                    required
                    defaultValue="1 piece"
                  />
                </div>

                <div className="flex gap-2.5 pt-4">
                  <button
                    type="button"
                    onClick={() => setInquiryModal(null)}
                    className="w-1/2 border border-slate-200 dark:border-slate-800 py-2.5 rounded text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e293b]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-[#15305b] hover:bg-[#0e2243] text-white py-2.5 rounded text-xs font-bold shadow"
                  >
                    Submit Request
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

// Root Diamonds Component wrapped in Suspense to satisfy Next.js useSearchParams rule
export default function Diamonds() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#15305b]"></div>
      </div>
    }>
      <DiamondsCatalogContent />
    </Suspense>
  );
}
