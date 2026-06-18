// src/app/diamond-material/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaMicroscope, FaCheckCircle, FaTools, FaFileAlt } from "react-icons/fa";

function DiamondMaterialContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const gradeParam = searchParams.get("grade") || "seed";

  const [activeGrade, setActiveGrade] = useState(gradeParam);
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    setActiveGrade(gradeParam);
  }, [gradeParam]);

  const grades = [
    {
      id: "seed",
      title: "CVD Seed Crystals",
      desc: "Ultra-flat, high-crystallinity diamond seed plates. Essential for growing high-purity single crystal CVD diamonds or diamond film substrates.",
      specs: [
        { label: "Orientation", val: "(100) < 5° deviation" },
        { label: "Surface Finish", val: "Ra < 3 nm (Double Sided Polished)" },
        { label: "Nitrogen Content", val: "< 5 ppm or Ultra-low < 5 ppb" },
        { label: "Dimensions", val: "3x3 mm to 12x12 mm" },
      ],
      applications: "Homogeneous diamond film cultivation, high-pressure research anvils.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "thermal",
      title: "Thermal Management Grade",
      desc: "Advanced heat sink substrates featuring the highest thermal conductivity of any solid material. Ideal for microelectronic power amplifiers, RF diodes, and semiconductor chips.",
      specs: [
        { label: "Thermal Conductivity", val: "1800 - 2200 W/m·K" },
        { label: "Dielectric Constant", val: "5.7 at 10 GHz" },
        { label: "Surface Flatness", val: "< 1 µm over 10 mm" },
        { label: "Metallization", val: "Available Ti/Pt/Au or Cr/Au coating" },
      ],
      applications: "High-power lasers, telecom optical transceivers, radar modules.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "mechanical",
      title: "Mechanical Grade",
      desc: "Super-hard diamond sheets designed for precision cutting inserts, micro-drills, high-load wear parts, and wire-drawing dies.",
      specs: [
        { label: "Hardness", val: "100 GPa (Knoop hardness)" },
        { label: "Young's Modulus", val: "1050 GPa" },
        { label: "Density", val: "3.52 g/cm³" },
        { label: "Friction Coefficient", val: "0.05 to 0.1 (in air)" },
      ],
      applications: "Extreme speed stone routers, aerospace CFRP cutting blades, optical lens turning.",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "optical",
      title: "Optical Grade",
      desc: "Single-crystal window disks with broad optical transparency spanning UV to Far Infrared. Features high thermal stability and laser damage threshold.",
      specs: [
        { label: "Transmission Range", val: "220 nm to > 20 µm" },
        { label: "Absorption Coefficient", val: "< 0.05 cm⁻¹ at 10.6 µm" },
        { label: "Birefringence", val: "Δn < 1 x 10⁻⁵" },
        { label: "Laser Damage Threshold", val: "> 50 GW/cm² (pulsed 1064 nm)" },
      ],
      applications: "CO2 industrial laser cutters, synchrotron beamlines, outer-atmosphere space sensors.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "electronic",
      title: "Electronic Grade",
      desc: "Extremely high purity single crystals with ultra-long carrier lifetime and charge collection efficiency. Used in ionizing radiation particle detectors.",
      specs: [
        { label: "Charge Carrier Lifetime", val: "> 200 ns" },
        { label: "Dislocation Density", val: "< 10³ cm⁻²" },
        { label: "Boron/Nitrogen purity", val: "< 1 ppb (detector grade)" },
        { label: "Resistivity", val: "> 10¹³ Ω·cm" },
      ],
      applications: "Large Hadron Collider detectors, alpha/beta particle sensors, neutron monitors.",
      image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "quantum",
      title: "Quantum Material",
      desc: "Engineered single-crystal diamonds with controlled Nitrogen-Vacancy (NV) centers. Operates as solid-state spin qubits for quantum computing and magnetometry.",
      specs: [
        { label: "NV Center Concentration", val: "0.01 - 5 ppm (customizable)" },
        { label: "Spin Coherence (T2)", val: "> 500 µs (at room temp)" },
        { label: "13C Isotopic Abundance", val: "0.01% (purified isotopic matrix)" },
        { label: "Crystal Thickness", val: "0.5 mm or 1.0 mm" },
      ],
      applications: "Quantum computers, bio-magnetic imaging sensors, hyper-sensitive gyroscopes.",
      image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "tweeters",
      title: "Dome Tweeters",
      desc: "Ultralight, super-stiff diamond dome diaphragms. Providing acoustic clarity and transient frequency response extending past 50 kHz.",
      specs: [
        { label: "Dome Diameter", val: "25 mm, 30 mm, or 50 mm" },
        { label: "Thickness", val: "30 µm to 50 µm" },
        { label: "First Breakup Mode", val: "> 70 kHz" },
        { label: "Acoustic Velocity", val: "18,000 m/s" },
      ],
      applications: "Hi-Fi audiophile loudspeaker arrays, reference studio monitor tweeters.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=350&auto=format&fit=crop",
    },
  ];

  const currentGrade = grades.find((g) => g.id === activeGrade) || grades[0];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
    }, 3000);
  };

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Industrial & Scientific Diamonds
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Technical Diamond Materials
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Engineered CVD substrates grown under strict thermodynamic control to meet demanding optical, electronic, acoustic, and wear specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Menu */}
          <div className="lg:col-span-3 bg-white dark:bg-[#0f172a] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-md">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 dark:border-slate-850 pb-2">
              Select Grade
            </h3>
            <div className="flex flex-col gap-1">
              {grades.map((grade) => (
                <button
                  key={grade.id}
                  onClick={() => {
                    setActiveGrade(grade.id);
                    router.push(`/diamond-material?grade=${grade.id}`);
                  }}
                  className={`text-left text-xs font-bold py-3 px-4 rounded-xl transition-all cursor-pointer ${
                    activeGrade === grade.id
                      ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary shadow"
                      : "text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-[#1e293b]"
                  }`}
                >
                  {grade.title}
                </button>
              ))}
            </div>
          </div>

          {/* Details Content Card */}
          <div className="lg:col-span-6 bg-white dark:bg-[#0f172a] rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="h-48 overflow-hidden rounded-2xl">
                <img
                  src={currentGrade.image}
                  alt={currentGrade.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <h2 className="text-2xl font-black text-[#15305b] dark:text-white flex items-center gap-2 mb-3">
                  <FaMicroscope className="text-accent" /> {currentGrade.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {currentGrade.desc}
                </p>
              </div>

              {/* Specs Table */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Key Technical Specifications
                </h4>
                <div className="border border-slate-100 dark:border-slate-800/80 rounded-xl overflow-hidden text-xs">
                  {currentGrade.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex justify-between p-3 border-b border-slate-50 dark:border-slate-800/40 last:border-0 bg-slate-50/50 dark:bg-[#111827]/40"
                    >
                      <span className="font-semibold text-slate-500">{spec.label}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{spec.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications block */}
              <div className="bg-[#15305b]/5 dark:bg-[#1e293b]/50 p-4 rounded-xl border border-[#15305b]/10 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase text-[#15305b] dark:text-accent mb-1 flex items-center gap-1.5">
                  <FaTools /> Target Applications
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed font-medium">
                  {currentGrade.applications}
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry form Column */}
          <div className="lg:col-span-3 bg-white dark:bg-[#0f172a] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-md">
            <h3 className="text-sm font-bold text-[#15305b] dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
              <FaFileAlt /> Custom Request
            </h3>
            
            {inquirySent ? (
              <div className="text-center py-10 flex flex-col items-center gap-2">
                <FaCheckCircle className="text-emerald-500 text-4xl" />
                <h4 className="font-bold text-sm">Specification Sent</h4>
                <p className="text-[10px] text-slate-500">A materials scientist will review your drawing/specs and contact you.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  DiaLabSHM manufactures substrates to order. Fill out the dimensional request specs:
                </p>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400">Target Grade</label>
                  <input
                    type="text"
                    readOnly
                    value={currentGrade.title}
                    className="bg-slate-100 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded p-2 text-xs font-bold text-slate-600 dark:text-slate-300 outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400">Width x Length (mm)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5.0 x 5.0 mm"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400">Thickness (mm)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 0.5 mm"
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400">Metallization? / Comments</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Double-sided metallization Ti/Pt/Au, wire bonding..."
                    className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-850 rounded p-2 text-xs focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#15305b] hover:bg-[#0e2243] text-white font-bold py-2.5 rounded text-xs transition-colors cursor-pointer"
                >
                  Send Technical Inquiry
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default function DiamondMaterial() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#15305b]"></div>
      </div>
    }>
      <DiamondMaterialContent />
    </Suspense>
  );
}
