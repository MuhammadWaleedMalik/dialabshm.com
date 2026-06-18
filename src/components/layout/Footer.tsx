// src/components/layout/Footer.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

export default function Footer() {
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
      .catch((err) => console.log("Footer contact fetch failed, using fallback"));
  }, []);

  const socialLinks = [
    { icon: <FaFacebookF />, href: contactInfo.facebook },
    { icon: <FaLinkedinIn />, href: contactInfo.linkedin },
    { icon: <FaInstagram />, href: contactInfo.instagram },
    { icon: <FaYoutube />, href: contactInfo.youtube },
  ];

  const quickLinks = [
    { label: "About", href: "/about" },
    { label: "Diamond", href: "/diamonds" },
    { label: "Jewelry", href: "/jewelry" },
    { label: "Diamond Material", href: "/diamond-material" },
    { label: "Equipment", href: "/equipment" },
    { label: "News & Blogs", href: "/news-blogs" },
    { label: "Contact", href: "/contact" },
  ];

  const recentPosts = [
    {
      title: "CVD Single-Crystal Growth Process Breakthrough",
      date: "May 18, 2026",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
      href: "/news-blogs",
    },
    {
      title: "Optical Grade Diamond Windows for High-Power Lasers",
      date: "May 12, 2026",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=150&auto=format&fit=crop",
      href: "/news-blogs",
    },
    {
      title: "DiaLabSHM at Dubai International Diamond Jewelry Expo",
      date: "May 05, 2026",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=150&auto=format&fit=crop",
      href: "/news-blogs",
    },
  ];

  return (
    <footer className="bg-[#0e2243] text-white border-t border-[#1e293b] pt-12 pb-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {/* Column 1: Bio */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center text-accent">
              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 15 L80 40 L50 85 L20 40 Z" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
                <path d="M50 15 L35 40 L50 85 L65 40 Z" stroke="currentColor" strokeWidth="4" />
              </svg>
            </div>
            <span className="text-lg font-extrabold tracking-wider text-white">
              DiaLab<span className="text-accent">SHM</span>
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            As a leading CVD lab-grown diamond producer, DiaLabSHM is providing high-quality products used in jewelry industry and various high-tech fields.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-2">
            {socialLinks.map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#15305b] hover:bg-accent hover:text-primary transition-all flex items-center justify-center text-sm shadow"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-base font-extrabold tracking-wide mb-5 pb-2 border-b border-slate-700/50 inline-block">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-300">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <Link href={link.href} className="hover:text-accent transition-colors flex items-center gap-1">
                  <span>•</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div>
          <h3 className="text-base font-extrabold tracking-wide mb-5 pb-2 border-b border-slate-700/50 inline-block">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-4 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <FaMapMarkerAlt className="text-accent mt-1 flex-shrink-0" />
              <span>{contactInfo.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <FaPhoneAlt className="text-accent flex-shrink-0" />
              <a href={`tel:${contactInfo.phone}`} className="hover:text-accent transition-colors">
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5 font-medium">
              <FaEnvelope className="text-accent flex-shrink-0" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-accent transition-colors">
                {contactInfo.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Recent Posts */}
        <div>
          <h3 className="text-base font-extrabold tracking-wide mb-5 pb-2 border-b border-slate-700/50 inline-block">
            Recent Posts
          </h3>
          <div className="flex flex-col gap-3">
            {recentPosts.map((post, idx) => (
              <Link key={idx} href={post.href} className="flex gap-3 items-center group">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-12 h-12 rounded object-cover border border-slate-700 group-hover:border-accent transition-all flex-shrink-0"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-200 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
                    {post.title}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 border-t border-slate-700/40 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-400">
          Copyright © {new Date().getFullYear()} Ningbo DiaLabSHM Technology Co., Ltd. All Rights Reserved.
        </p>
        <div className="flex gap-4 text-xs text-slate-400">
          <Link href="/privacy" className="hover:text-accent transition-colors">
            Privacy Policy
          </Link>
          <span>|</span>
          <span className="text-slate-500">Design Clone & Enhanced</span>
        </div>
      </div>
    </footer>
  );
}

