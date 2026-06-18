"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaSearch,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaUser,
  FaSignOutAlt,
  FaLock,
  FaTag,
  FaThLarge
} from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, user, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Dynamic Contact Information state
  const [contactInfo, setContactInfo] = useState({
    phone: "+86 13515887660",
    email: "trade@dialabshm.com",
    address: "No.998, Zhongguan Road, Zhenhai District, Ningbo, China",
    facebook: "https://www.facebook.com/ningbocrysdiam",
    linkedin: "https://www.linkedin.com/company/crysdiam",
    instagram: "https://www.instagram.com/ningbo_crysdiam/",
    youtube: "https://www.youtube.com/@Ningbo_Crysdiam"
  });

  // Fetch dynamic contact info on mount
  useEffect(() => {
    fetch("/api/contact")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (data && !data.error) {
          setContactInfo(data);
        }
      })
      .catch((err) => console.log("Header contact fetch failed, using default fallback"));
  }, [pathname]); // Refresh on navigation changes as well

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/news-blogs?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { href: "/about", label: "About" },
    {
      label: "Diamond",
      subItems: [
        {
          href: "/diamonds?type=rough",
          label: "Rough Diamond",
          img: "https://shopcdnpro.grainajz.com/category/43456/877/d70c7814eb76a940ef58e5de3ef2c34c/2-1.jpg",
        },
        {
          href: "/diamonds?type=polished",
          label: "Polished Diamond",
          img: "https://shopcdnpro.grainajz.com/category/43456/877/da960979e19046e1ea95eb3eccb047f9/1-1-1.jpg",
        },
      ],
    },
    {
      label: "Jewelry",
      subItems: [
        { href: "/jewelry?category=ring", label: "Ring", img: "https://shopcdnpro.grainajz.com/category/43456/877/7a0cbf24a246c0ad93b70cac2e53a3a0/2-2.jpg" },
        { href: "/jewelry?category=necklace", label: "Necklace", img: "https://shopcdnpro.grainajz.com/category/43456/877/7a0cbf24a246c0ad93b70cac2e53a3a0/2-2.jpg" },
        { href: "/jewelry?category=earring", label: "Earring", img: "https://shopcdnpro.grainajz.com/category/43456/877/7a0cbf24a246c0ad93b70cac2e53a3a0/2-2.jpg" },
        { href: "/jewelry?category=bracelet", label: "Bracelet", img: "https://shopcdnpro.grainajz.com/category/43456/877/7a0cbf24a246c0ad93b70cac2e53a3a0/2-2.jpg" },
      ],
    },
    {
      label: "Diamond Material",
      subItems: [
        { href: "/diamond-material?grade=seed", label: "Seed Crystals", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=thermal", label: "Thermal Grade", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=mechanical", label: "Mechanical Grade", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=optical", label: "Optical Grade", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=electronic", label: "Electronic Grade", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=quantum", label: "Quantum Material", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
        { href: "/diamond-material?grade=tweeters", label: "Dome Tweeters", img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg" },
      ],
    },
    {
      label: "Equipment",
      subItems: [
        { href: "/equipment?type=reactor", label: "MPCVD Reactor", img: "https://shopcdnpro.grainajz.com/category/43456/877/19eeca33adc852a01029913d41a328c0/1-2.jpg" },
        { href: "/equipment?type=laser", label: "Laser Machine", img: "https://shopcdnpro.grainajz.com/category/43456/877/19eeca33adc852a01029913d41a328c0/1-2.jpg" },
      ],
    },
    { href: "/pricing", label: "Pricing", icon: <FaTag className="text-accent text-[9px]" /> },
    { href: "/news-blogs", label: "News & Blogs" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className={`w-full z-50 sticky top-0 font-sans select-none transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-md"}`}>
      {/* Top Bar */}
      <div className="bg-[#15305b] text-white text-xs py-2 px-4 md:px-8 border-b border-[#0e2243]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center justify-center gap-4 text-center sm:text-left">
            <span className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <FaMapMarkerAlt className="text-accent text-[10px]" />
              {contactInfo.address}
            </span>
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <FaPhoneAlt className="text-accent text-[10px]" />
              {contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <FaEnvelope className="text-accent text-[10px]" />
              {contactInfo.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center bg-[#0e2243] rounded px-2 py-0.5 border border-slate-700">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="bg-transparent text-white focus:outline-none text-xs w-28"
                    autoFocus
                  />
                  <button type="submit"><FaSearch className="text-slate-400 hover:text-white cursor-pointer ml-1" /></button>
                  <button type="button" onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-white ml-2 text-[10px]">✕</button>
                </form>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="hover:text-accent transition-colors"><FaSearch /></button>
              )}
            </div>

            <span className="text-slate-600">|</span>

            {/* Socials */}
            <div className="flex items-center gap-2">
              <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><FaFacebookF /></a>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><FaLinkedinIn /></a>
              <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><FaInstagram /></a>
              <a href={contactInfo.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><FaYoutube /></a>
            </div>

            <span className="text-slate-600">|</span>

            {/* Dark Mode */}
            <button onClick={toggleTheme} className="hover:text-accent transition-colors">
              {theme === "dark" ? <FaSun className="text-amber-400" /> : <FaMoon className="text-slate-300" />}
            </button>

            <span className="text-slate-600">|</span>

            {/* Auth Dropdown */}
            {isLoggedIn && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <FaUser className="text-accent text-[10px]" />
                  <span className="max-w-[80px] truncate">{user.name}</span>
                  <FaChevronDown className="text-[8px]" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-[#15305b] border border-slate-700 rounded shadow-xl py-1.5 z-50">
                    <div className="px-3 py-1.5 border-b border-slate-700 text-[10px] text-slate-300 truncate">
                      {user.email}
                      {user.role === "admin" ? (
                        <span className="block mt-0.5 text-amber-400 font-semibold uppercase text-[8px] tracking-wider">System Admin</span>
                      ) : (
                        <span className="block mt-0.5 text-slate-400 uppercase text-[8px] tracking-wider">
                          Plan: {user.subscription ? `${user.subscription.package} (${user.subscription.status})` : "None"}
                        </span>
                      )}
                    </div>
                    {user.role === "admin" ? (
                      <Link
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-[#0e2243] hover:text-accent transition-colors text-xs font-medium"
                      >
                        <FaThLarge className="text-accent" /> Admin Dashboard
                      </Link>
                    ) : (
                      <>
                        <Link href="/services" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-[#0e2243] hover:text-accent transition-colors text-xs">
                          <FaLock className="text-accent" /> My Services
                        </Link>
                      </>
                    )}
                    <button
                      onClick={async () => {
                        await logout();
                        setUserMenuOpen(false);
                        router.push("/");
                      }}
                      className="flex items-center gap-2 w-full text-left px-3 py-2 border-t border-slate-700/50 hover:bg-red-900/30 hover:text-red-400 transition-colors text-xs cursor-pointer"
                    >
                      <FaSignOutAlt /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="flex items-center gap-1.5 hover:text-accent transition-colors">
                <FaUser className="text-[10px]" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white dark:bg-[#090e1a] border-b border-slate-100 dark:border-slate-800 transition-colors duration-300 py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-10 h-10 flex items-center justify-center text-[#15305b] dark:text-white">
              <svg className="w-full h-full transform group-hover:scale-105 transition-transform duration-300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 15 L80 40 L50 85 L20 40 Z" fill="currentColor" opacity="0.15" />
                <path d="M50 15 L80 40 L50 85 L20 40 Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
                <path d="M50 15 L50 85" stroke="currentColor" strokeWidth="4" />
                <path d="M20 40 L80 40" stroke="currentColor" strokeWidth="4" />
                <path d="M50 15 L35 40 L50 85 L65 40 Z" stroke="currentColor" strokeWidth="3" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wider leading-none text-[#15305b] dark:text-white">
                DiaLab<span className="text-amber-500">SHM</span>
              </span>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 tracking-[0.18em] uppercase mt-0.5">
                CVD Diamond Technology
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link, idx) => {
              if ("subItems" in link && link.subItems) {
                const isLargeMenu = link.subItems.length > 4;
                return (
                  <div
                    key={idx}
                    className="relative group py-2"
                    onMouseEnter={() => setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#15305b] dark:hover:text-amber-400 transition-colors px-2 py-1 rounded focus:outline-none">
                      {link.label}
                      <FaChevronDown className={`text-[9px] transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`} />
                    </button>

                    <div className={`absolute left-1/2 -translate-x-1/2 top-full bg-white dark:bg-[#0f172a] shadow-2xl border border-slate-100 dark:border-slate-800 rounded-xl py-3 hidden group-hover:block z-50 animate-fadeIn ${isLargeMenu ? "w-64" : "w-52"}`}>
                      {link.subItems.map((sub, sIdx) => (
                        <Link
                          key={sIdx}
                          href={sub.href}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1e293b] hover:text-[#15305b] dark:hover:text-amber-400 transition-colors group/item"
                        >
                          <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-700">
                            <img src={sub.img} alt={sub.label} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-300" />
                          </div>
                          <span>{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              } else {
                return (
                  <Link
                    key={idx}
                    href={(link as any).href}
                    className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded transition-colors ${
                      pathname === (link as any).href
                        ? "text-[#15305b] dark:text-amber-400 bg-slate-50 dark:bg-[#1e293b]"
                        : "text-slate-700 dark:text-slate-200 hover:text-[#15305b] dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-[#1e293b]"
                    }`}
                  >
                    {(link as any).icon}
                    {link.label}
                  </Link>
                );
              }
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {!isLoggedIn && (
              <Link href="/register" className="text-sm font-semibold text-[#15305b] dark:text-amber-400 px-3 py-2 hover:underline transition-colors">
                Register
              </Link>
            )}
            {isLoggedIn && user && user.role === "admin" ? (
              <Link
                href="/dashboard"
                className="bg-[#15305b] hover:bg-[#0e2243] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow hover:shadow-lg"
              >
                Dashboard Portal
              </Link>
            ) : (
              <Link
                href="/contact?type=quote"
                className="bg-[#15305b] hover:bg-[#0e2243] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow hover:shadow-lg"
              >
                Get a Quote
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-[#15305b] dark:hover:text-amber-400 focus:outline-none"
          >
            {mobileMenuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-white dark:bg-[#090e1a] border-t border-slate-100 dark:border-slate-800 py-4 px-6 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            {navLinks.map((link, idx) => {
              if ("subItems" in link && link.subItems) {
                return (
                  <div key={idx} className="border-b border-slate-100 dark:border-slate-800 pb-1 mb-1">
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      className="flex items-center justify-between w-full text-left text-sm font-semibold text-slate-700 dark:text-slate-200 py-2 hover:text-[#15305b] dark:hover:text-amber-400"
                    >
                      <span>{link.label}</span>
                      <FaChevronDown className={`text-[10px] transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`} />
                    </button>
                    {activeDropdown === link.label && (
                      <div className="pl-3 flex flex-col gap-1 mb-1">
                        {link.subItems.map((sub, sIdx) => (
                          <Link
                            key={sIdx}
                            href={sub.href}
                            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 py-1.5 hover:text-[#15305b] dark:hover:text-amber-400"
                          >
                            <div className="w-7 h-7 rounded overflow-hidden flex-shrink-0">
                              <img src={sub.img} alt={sub.label} className="w-full h-full object-cover" />
                            </div>
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              } else {
                return (
                  <Link
                    key={idx}
                    href={(link as any).href}
                    className={`flex items-center gap-1.5 text-sm font-semibold py-2 border-b border-slate-50 dark:border-slate-800 hover:text-[#15305b] dark:hover:text-amber-400 ${
                      pathname === (link as any).href ? "text-[#15305b] dark:text-amber-400" : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {(link as any).icon}
                    {link.label}
                  </Link>
                );
              }
            })}

            <div className="mt-3 flex flex-col gap-2">
              {isLoggedIn && user ? (
                <>
                  {user.role === "admin" ? (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center bg-amber-500/20 text-amber-500 py-2 rounded-lg text-sm font-semibold hover:bg-amber-500/30"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      href="/services"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center bg-slate-100 dark:bg-[#1e293b] text-[#15305b] dark:text-amber-400 py-2 rounded-lg text-sm font-semibold hover:opacity-90"
                    >
                      My Services
                    </Link>
                  )}
                  <button
                    onClick={async () => {
                      await logout();
                      setMobileMenuOpen(false);
                      router.push("/");
                    }}
                    className="text-center border border-red-300 text-red-500 py-2 rounded-lg text-sm font-semibold hover:bg-red-50/10 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center bg-slate-100 dark:bg-[#1e293b] text-[#15305b] dark:text-amber-400 py-2 rounded-lg text-sm font-semibold"
                >
                  Login / Register
                </Link>
              )}
              {isLoggedIn && user && user.role === "admin" ? null : (
                <Link href="/contact?type=quote" className="text-center bg-[#15305b] text-white py-2.5 rounded-full text-sm font-semibold hover:bg-[#0e2243] transition-colors">
                  Get a Quote
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

