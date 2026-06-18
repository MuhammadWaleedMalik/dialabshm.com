// src/app/news-blogs/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaSearch, FaCalendarAlt, FaTag, FaBookOpen } from "react-icons/fa";

function NewsBlogsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const queryParam = searchParams.get("q") || "";

  const [searchVal, setSearchVal] = useState(queryParam);
  const [filterTag, setFilterTag] = useState("All");
  const [activeArticle, setActiveArticle] = useState<any | null>(null);

  useEffect(() => {
    setSearchVal(queryParam);
  }, [queryParam]);

  const articles = [
    {
      id: "art-1",
      tag: "Technology",
      date: "May 18, 2026",
      title: "CVD Single-Crystal Growth Process Breakthrough",
      excerpt: "Our engineering lab has successfully grown a 15-carat single-crystal diamond block with record-low impurity levels, demonstrating scaling improvements in our next-generation MPCVD reactors.",
      content: "DiaLabSHM's materials development team has achieved a major milestone in high-rate CVD growth. By optimizing the microwave plasma density and thermal uniformity across a 4-inch substrate stage, we grown a flawless 15-carat single-crystal diamond slab. Analytical tests reveal a nitrogen impurity level of less than 2 parts per billion (ppb), representing detector-grade clarity. This breakthrough enables higher yield and sets a new industry benchmark for large-area semiconductor substrates and luxury gemstones alike.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "art-2",
      tag: "Product",
      date: "May 12, 2026",
      title: "Optical Grade Diamond Windows for High-Power Lasers",
      excerpt: "An overview of our customized optical diamond windows designed for ultra-high transmittance across ultraviolet and infrared spectra, supporting megawatt-level pulsed laser systems.",
      content: "With industrial laser systems pushing past the megawatt power threshold, traditional optical glasses fail due to thermal lensing and mechanical cracking. DiaLabSHM's optical-grade CVD diamond windows offer the ideal solution. Boasting the highest thermal conductivity of any known substance alongside low absorption in infrared and ultraviolet ranges, these windows maintain structural stability under extreme photon bombardment. We are now offering double-sided polished windows from 10 mm to 50 mm in diameter, with customizable AR and metallization coatings.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=350&auto=format&fit=crop",
    },
    {
      id: "art-3",
      tag: "Event",
      date: "May 05, 2026",
      title: "DiaLabSHM at Dubai International Diamond Jewelry Expo",
      excerpt: "Highlights from our recent presentation at the Dubai Expo, displaying our calibrated gem parcels and bespoke fancy color lab diamond jewelry designs to international distributors.",
      content: "DiaLabSHM's wholesale division returned from a highly successful week at the Dubai International Diamond Jewelry Expo. Our showcase featured a spectacular array of colored CVD diamonds, including fancy pinks and deep yellows, alongside matched pairs of D-color rounds and cushion cuts. We established new supply contracts with major Middle Eastern and South Asian jewelry chains. Our sales director gave a keynote speech on the sustainability advantages of fully integrated, laboratory-grown diamond production chains.",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=350&auto=format&fit=crop",
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/news-blogs?q=${encodeURIComponent(searchVal)}`);
  };

  const filteredArticles = articles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchVal.toLowerCase()) ||
      art.content.toLowerCase().includes(searchVal.toLowerCase());
    
    const matchesTag = filterTag === "All" || art.tag === filterTag;
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="bg-[#f8fafc] dark:bg-[#090e1a] text-slate-800 dark:text-slate-100 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#15305b] dark:text-accent block mb-2">
            Company Updates
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            News & Technical Blogs
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Stay informed about the latest advances in CVD single crystal grow parameters, new industrial product launches, and our global trading schedules.
          </p>
        </div>

        {/* Search and Tag filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-[#0f172a] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-md mb-10">
          {/* Search form */}
          <form onSubmit={handleSearch} className="relative w-full md:w-80 flex items-center bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search news and articles..."
              className="bg-transparent text-xs w-full focus:outline-none"
            />
            <button type="submit" className="text-slate-400 hover:text-slate-600">
              <FaSearch />
            </button>
          </form>

          {/* Tag selector */}
          <div className="flex gap-2">
            {["All", "Technology", "Product", "Event"].map((tag) => (
              <button
                key={tag}
                onClick={() => setFilterTag(tag)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                  filterTag === tag
                    ? "bg-[#15305b] dark:bg-accent text-white dark:text-primary"
                    : "bg-slate-50 dark:bg-[#1e293b] text-slate-600 dark:text-slate-350 hover:bg-slate-100"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Listing Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md">
            <p className="text-sm text-slate-500">No matching articles found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                className="bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#0f172a]/90 text-[10px] font-bold px-3 py-1 rounded-full shadow text-slate-800 dark:text-white uppercase flex items-center gap-1.5">
                    <FaTag className="text-accent text-[9px]" /> {art.tag}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 mb-2.5">
                      <FaCalendarAlt /> {art.date}
                    </span>
                    <h3 className="text-base font-extrabold text-[#15305b] dark:text-white group-hover:text-accent transition-colors leading-snug mb-3.5">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mb-6">
                      {art.excerpt}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveArticle(art)}
                    className="w-full border border-slate-200 dark:border-slate-800 hover:border-slate-450 text-[#15305b] dark:text-accent hover:bg-slate-50 dark:hover:bg-[#1e293b] font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
                  >
                    Read Full Article
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reader Dialog Modal */}
        {activeArticle && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-[#0f172a] rounded-3xl max-w-2xl w-full p-8 shadow-2xl border border-slate-100 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 text-slate-450 hover:text-slate-650 text-sm cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-3">
                <span className="flex items-center gap-1">
                  <FaCalendarAlt /> {activeArticle.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 uppercase tracking-wider text-accent">
                  <FaTag /> {activeArticle.tag}
                </span>
              </div>

              <h2 className="text-2xl font-black text-[#15305b] dark:text-white mb-6">
                {activeArticle.title}
              </h2>

              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-64 object-cover rounded-2xl mb-6"
              />

              <div className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed space-y-4">
                <p className="font-semibold text-slate-800 dark:text-white border-l-2 border-accent pl-3 text-xs mb-4">
                  {activeArticle.excerpt}
                </p>
                <p>{activeArticle.content}</p>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-850 mt-8 pt-6 flex justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="bg-[#15305b] hover:bg-[#0e2243] text-white px-6 py-2.5 rounded text-xs font-bold"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function NewsBlogs() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#15305b]"></div>
      </div>
    }>
      <NewsBlogsContent />
    </Suspense>
  );
}
