// src/app/about/page.tsx
import { FaGraduationCap, FaMicroscope, FaCheckCircle, FaAward, FaBuilding } from "react-icons/fa";

export default function About() {
  const milestones = [
    { year: "2015", event: "Establishment of DiaLabSHM CVD Diamond Lab in Ningbo, China" },
    { year: "2018", event: "Completed 500+ MPCVD Reactor installations; launched optical window trials" },
    { year: "2021", event: "Received quality and manufacturing patents; scaled production to 1,500 reactors" },
    { year: "2024", event: "Annual output exceeded 2,000,000 carats; opened Dubai and New York sales branches" },
  ];

  const values = [
    {
      title: "Scientific Rigor",
      desc: "Our engineering team continuously optimizes gas ratios, temperature ranges, and growth rates to achieve superior diamond lattice configurations.",
      icon: <FaMicroscope />
    },
    {
      title: "Vertical Integration",
      desc: "From designing MPCVD reactors, growing seed crystals, laser cutting, to polishing and certification, we control the entire lifecycle.",
      icon: <FaBuilding />
    },
    {
      title: "Collaborative R&D",
      desc: "Partnered with national research institutes like the Institute of Materials Technology to advance semiconductor-grade diamond applications.",
      icon: <FaGraduationCap />
    }
  ];

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Banner Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Company Profile
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            About DiaLabSHM
          </h1>
          <div className="w-12 h-1 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Leading the field in the industrialization of Chemical Vapor Deposition (CVD) single-crystal diamonds. We supply premium gemstones to the jewelry market and specialized diamond materials to advanced science sectors.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-[#15305b] dark:text-white">
              Cultivating Brilliance, Atom-by-Atom
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              At DiaLabSHM, we use advanced MPCVD (Microwave Plasma Chemical Vapor Deposition) technology to recreate the intense conditions of natural diamond growth inside custom vacuum chambers. Methane and hydrogen gases are ionized into a glowing plasma, causing carbon atoms to rain down and crystallize onto seed substrates.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This process produces single-crystal diamonds with identical chemical, physical, and optical attributes to earth-mined diamonds, but with a highly controlled structure optimized for either breathtaking beauty or industrial performance.
            </p>
            
            {/* List items */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <FaCheckCircle className="text-[#15305b] dark:text-accent flex-shrink-0" />
                <span>99.999% high-purity gas filtration systems</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <FaCheckCircle className="text-[#15305b] dark:text-accent flex-shrink-0" />
                <span>Advanced mechanical cutting and double-sided polishing</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <FaCheckCircle className="text-[#15305b] dark:text-accent flex-shrink-0" />
                <span>Patented MPCVD reactor hardware design</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=650&auto=format&fit=crop"
              alt="Lab research"
              className="rounded-3xl shadow-xl w-full border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>

        {/* Corporate Values */}
        <div className="bg-white dark:bg-[#0f172a] rounded-3xl p-10 shadow-xl border border-slate-100 dark:border-slate-800 mb-24">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white text-center mb-10">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4">
                <div className="w-14 h-14 rounded-full bg-[#15305b]/10 dark:bg-accent/10 text-[#15305b] dark:text-accent flex items-center justify-center text-2xl mb-4">
                  {val.icon}
                </div>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mb-2">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones timeline */}
        <div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white text-center mb-12">
            Our Journey
          </h3>
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-8">
            {milestones.map((mile, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Year tag left on medium screens */}
                <div className="hidden md:block absolute right-full mr-8 top-0.5 text-right font-extrabold text-[#15305b] dark:text-accent text-lg">
                  {mile.year}
                </div>
                
                {/* Circle marker */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#090e1a] border-4 border-[#15305b] dark:border-accent group-hover:scale-125 transition-transform" />
                
                {/* Content */}
                <div>
                  <span className="md:hidden font-extrabold text-[#15305b] dark:text-accent block text-sm mb-1">
                    {mile.year}
                  </span>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {mile.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
