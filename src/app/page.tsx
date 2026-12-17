"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

declare global {
  interface Window {
    Swiper?: new (selector: string, options: Record<string, unknown>) => unknown;
    WOW?: new () => { init(): void };
  }
}

// ==================== DATA ====================

const navItems = [
  { name: "About", href: "/about" },
  {
    name: "Diamond",
    href: "javascript:void(0)",
    sub: [
      { name: "Rough Diamond", href: "/rough-diamond" },
      { name: "Polished Diamond", href: "/polished-diamond" }
    ]
  },
  {
    name: "Jewelry",
    href: "javascript:void(0)",
    sub: [
      { name: "Ring", href: "/ring" },
      { name: "Necklace", href: "/necklace" },
      { name: "Earring", href: "/earring" },
      { name: "Bracelet", href: "/bracelet" }
    ]
  },
  {
    name: "Diamond Material",
    href: "javascript:void(0)",
    sub: [
      { name: "Seed Crystals", href: "/seed-crystals" },
      { name: "Thermal Grade", href: "/thermal-grade" },
      { name: "Mechanical Grade", href: "/mechanical-grade" },
      { name: "Optical Grade", href: "/optical-grade" },
      { name: "Electronic Grade", href: "/electronic-grade" },
      { name: "Quantum Material", href: "/quantum-material" },
      { name: "Dome Tweeters", href: "/dome-tweeters" }
    ]
  },
  {
    name: "Equipment",
    href: "javascript:void(0)",
    sub: [
      { name: "MPCVD Reactor", href: "/mpcvd-reactor" },
      { name: "Laser Machine", href: "/laser-machine" }
    ]
  },
  { name: "News & Blogs", href: "/news--blogs" },
  { name: "Contact", href: "/contact" }
];

const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Diamond", href: "/diamond" },
  { name: "Jewelry", href: "/Jewelry" },
  { name: "Diamond Material", href: "/diamond-material" },
  { name: "Equipment", href: "/equipment" },
  { name: "News & Blogs", href: "/news--blogs" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog" }
];

const recentPosts = [
  { url: "/tv-sd-awarded-crysdiam-organizational-greenhouse-gas-verification-statement-and-product-carbon-footprint-verification-statement", img: "https://shopcdnpro.grainajz.com/category/43456/877/368dfe40993af4b8aa96d5c89029d3b9/fengmian.jpg" },
  { url: "/what-are-your-concerns-to-start-lab-grown-diamond-business", img: "https://shopcdnpro.grainajz.com/category/43456/877/e3402322000d79a380b659129880bd94/fengmian.jpg" },
  { url: "/which-jewelry-brands-have-launched-lab-grown-diamond-business", img: "https://shopcdnpro.grainajz.com/category/43456/877/079295a54bf2050ee29173254d9566ec/fengmian.jpg" },
  { url: "/why-do-consumers-choose-lab-grown-diamonds", img: "https://shopcdnpro.grainajz.com/category/43456/877/83067d398e1028b448d0b76ecb6d70b8/%E5%B0%81%E9%9D%A2.jpg" }
];

const socialLinks = [
  { name: "facebook", url: "https://www.facebook.com/ningbocrysdiam", icon: "iconfont-facebook" },
  { name: "linkedin", url: "https://www.linkedin.com/company/crysdiam", icon: "iconfont-linkedin" },
  { name: "instagram", url: "https://www.instagram.com/ningbo_crysdiam/", icon: "iconfont-instagram" },
  { name: "youtube", url: "https://www.youtube.com/@Ningbo_Crysdiam", icon: "iconfont-youtube" }
];

const languages = [
  { code: "en", label: "EN", flagPos: "-384px -38px", url: "https://www.crysdiamonline.com/" },
  { code: "ar", label: "AR", flagPos: "-90px -6px", url: "https://www.crysdiamonline.com/ar/" },
  { code: "bg", label: "BG", flagPos: "-216px -6px", url: "https://www.crysdiamonline.com/bg/" },
  { code: "hr", label: "HR", flagPos: "-300px -102px", url: "https://www.crysdiamonline.com/hr/" },
  { code: "cs", label: "CS", flagPos: "-90px -38px", url: "https://www.crysdiamonline.com/cs/" },
  { code: "da", label: "DA", flagPos: "-174px -38px", url: "https://www.crysdiamonline.com/da/" },
  { code: "nl", label: "NL", flagPos: "-342px -198px", url: "https://www.crysdiamonline.com/nl/" },
  { code: "fi", label: "FI", flagPos: "-258px -70px", url: "https://www.crysdiamonline.com/fi/" },
  { code: "fr", label: "FR", flagPos: "-300px -70px", url: "https://www.crysdiamonline.com/fr/" },
  { code: "de", label: "DE", flagPos: "-216px -38px", url: "https://www.crysdiamonline.com/de/" },
  { code: "el", label: "EL", flagPos: "-300px -38px", url: "https://www.crysdiamonline.com/el/" },
  { code: "hi", label: "HI", flagPos: "-216px -102px", url: "https://www.crysdiamonline.com/hi/" },
  { code: "it", label: "IT", flagPos: "-132px -134px", url: "https://www.crysdiamonline.com/it/" },
  { code: "ja", label: "JA", flagPos: "-216px -134px", url: "https://www.crysdiamonline.com/ja/" },
  { code: "ko", label: "KO", flagPos: "-6px -166px", url: "https://www.crysdiamonline.com/ko/" },
  { code: "no", label: "NO", flagPos: "-384px -198px", url: "https://www.crysdiamonline.com/no/" },
  { code: "pl", label: "PL", flagPos: "-48px -230px", url: "https://www.crysdiamonline.com/pl/" },
  { code: "pt", label: "PT", flagPos: "-132px -230px", url: "https://www.crysdiamonline.com/pt/" },
  { code: "ro", label: "RO", flagPos: "-216px -230px", url: "https://www.crysdiamonline.com/ro/" },
  { code: "ru", label: "RU", flagPos: "-258px -230px", url: "https://www.crysdiamonline.com/ru/" },
  { code: "es", label: "ES", flagPos: "-6px -70px", url: "https://www.crysdiamonline.com/es/" },
  { code: "sv", label: "SV", flagPos: "-342px -262px", url: "https://www.crysdiamonline.com/sv/" },
  { code: "tl", label: "TL", flagPos: "-132px -294px", url: "https://www.crysdiamonline.com/tl/" },
  { code: "iw", label: "IW", flagPos: "-174px -134px", url: "https://www.crysdiamonline.com/iw/" },
  { code: "id", label: "ID", flagPos: "-6px -134px", url: "https://www.crysdiamonline.com/id/" },
  { code: "sr", label: "SR", flagPos: "-216px -262px", url: "https://www.crysdiamonline.com/sr/" },
  { code: "uk", label: "UK", flagPos: "-258px -294px", url: "https://www.crysdiamonline.com/uk/" },
  { code: "vi", label: "VI", flagPos: "-216px -294px", url: "https://www.crysdiamonline.com/vi/" },
  { code: "hu", label: "HU", flagPos: "-384px -102px", url: "https://www.crysdiamonline.com/hu/" },
  { code: "th", label: "TH", flagPos: "-90px -294px", url: "https://www.crysdiamonline.com/th/" },
  { code: "tr", label: "TR", flagPos: "-174px -294px", url: "https://www.crysdiamonline.com/tr/" },
  { code: "af", label: "AF", flagPos: "-6px -6px", url: "https://www.crysdiamonline.com/af/" },
  { code: "ms", label: "MS", flagPos: "-132px -198px", url: "https://www.crysdiamonline.com/ms/" },
  { code: "is", label: "IS", flagPos: "-90px -134px", url: "https://www.crysdiamonline.com/is/" },
  { code: "bn", label: "BN", flagPos: "-258px -6px", url: "https://www.crysdiamonline.com/bn/" },
  { code: "lo", label: "LO", flagPos: "-216px -166px", url: "https://www.crysdiamonline.com/lo/" },
  { code: "la", label: "LA", flagPos: "-132px -166px", url: "https://www.crysdiamonline.com/la/" },
  { code: "mn", label: "MN", flagPos: "-48px -198px", url: "https://www.crysdiamonline.com/mn/" },
  { code: "my", label: "MY", flagPos: "-258px -198px", url: "https://www.crysdiamonline.com/my/" }
];

const products = [
  {
    name: "Lab-grown Diamond",
    href: "/diamonds",
    img: "https://shopcdnpro.grainajz.com/category/43456/877/d70c7814eb76a940ef58e5de3ef2c34c/2-1.jpg",
    desc: "White and fancy color lab-grown diamonds in various shapes and size."
  },
  {
    name: "Jewelry",
    href: "/Jewelry",
    img: "https://shopcdnpro.grainajz.com/category/43456/877/7a0cbf24a246c0ad93b70cac2e53a3a0/2-2.jpg",
    desc: "High quality lab-grown diamond jewelry products with excellent design and craftsmanship."
  },
  {
    name: "Diamond Material",
    href: "/diamond-material",
    img: "https://shopcdnpro.grainajz.com/category/43456/877/66d0a65c67ca3d2995799ffb3f03501a/2-3.jpg",
    desc: "Thermal Management Grade, Mechanical Grade, Optical Grade, Electronic Grade, Quantum Material, etc."
  },
  {
    name: "Equipment",
    href: "/equipment",
    img: "https://shopcdnpro.grainajz.com/category/43456/877/19eeca33adc852a01029913d41a328c0/1-2.jpg",
    desc: "MPCVD Reactor, Laser Machine developed by Crysdiam and upgradable."
  }
];

const stats = [
  { value: 11, suffix: "+", label: "Years of Experience" },
  { value: 1500, suffix: "", label: "MPCVD Reactors" },
  { value: 10000, suffix: "+", label: "Certified Stones" },
  { value: 2000000, suffix: "", label: "Carats Annual Output" }
];

// ==================== COMPONENT ====================

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [counterValues, setCounterValues] = useState(stats.map(() => 0));
  const swiperRef = useRef<any>(null);
  const counterStarted = useRef(false);

  // Form data for popup inquiry (same as contact)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    product: '',
    comments: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  // Counter animation
  useEffect(() => {
    const animateNumbers = () => {
      const counters = document.querySelectorAll('.counter');
      counters.forEach((counter, idx) => {
        const target = stats[idx].value;
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.ceil(current).toString();
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toString();
          }
        };
        updateCounter();
      });
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counterStarted.current) {
        counterStarted.current = true;
        animateNumbers();
      }
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.bobo-indicator');
    if (statsSection) observer.observe(statsSection);
    return () => observer.disconnect();
  }, []);

  // Swiper initialization
  useEffect(() => {
    const loadSwiper = async () => {
      // Load Swiper CSS and JS dynamically
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://shopcdnpro.grainajz.com/tpl-common/common/css/swiper7.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://shopcdnpro.grainajz.com/tpl-common/common/js/swiper7.js';
      script.async = true;
      script.onload = () => {
        if (window.Swiper) {
          new window.Swiper('#bobo-banner .swiper', {
            loop: true,
            autoplay: { delay: 4000 },
            navigation: {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            },
            pagination: {
              el: '.swiper-pagination',
              clickable: true,
            },
          });
        }
      };
      document.body.appendChild(script);
    };
    loadSwiper();
  }, []);

  // WOW.js initialization
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://shopcdnpro.grainajz.com/tpl-common/common/js/wow.js';
    script.async = true;
    script.onload = () => {
      if (window.WOW) new window.WOW().init();
    };
    document.body.appendChild(script);
  }, []);

  return (
    <>
      {/* External CSS */}
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/tpl-common/common/css/plugin_theme_css.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/solarsun_head/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/tpl-common/common/css/form.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/tpl-common/common/css/bootstrap-select.min.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/bobo_banner_1716270043169032/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/sutong_cases_1716270910158279/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/jwell_company_intro_1716271336598489/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/tpl-common/common/css/jquery.fancybox.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/bobo_indicator_1716271383932943/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/nans_company_intro_i_1716271415218438/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/ytht_global_1716271480272544/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/huake_side_bar_1716270450134608/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/arshine2_inquiry_1716271780715668/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/solarsun_foot/index.css" />
      <link rel="stylesheet" type="text/css" href="https://shopcdnpro.grainajz.com/tpl-common/common/css/cookie-policy.css" />

      {/* SVG Icons Sprite */}
      <svg aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <symbol id="icon-pdf1" viewBox="0 0 1024 1024"><path d="M821.457602 118.382249H205.725895c-48.378584 0-87.959995 39.583368-87.959996 87.963909v615.731707c0 48.378584 39.581411 87.959995 87.959996 87.959996h615.733664c48.380541 0 87.961952-39.581411 87.961952-87.959996V206.346158c-0.001957-48.378584-39.583368-87.963909-87.963909-87.963909zM493.962468 457.544987c-10.112054 32.545237-21.72487 82.872662-38.806571 124.248336-8.806957 22.378397-8.380404 18.480717-15.001764 32.609808l5.71738-1.851007c58.760658-16.443827 99.901532-20.519564 138.162194-27.561607-7.67796-6.06371-14.350194-10.751884-19.631237-15.586807-26.287817-29.101504-35.464584-34.570387-70.440002-111.862636v0.003913z m288.36767 186.413594c-7.476424 8.356924-20.670227 13.191847-40.019704 13.191847-33.427694 0-63.808858-9.229597-107.79277-31.660824-75.648648 8.356924-156.097 17.214754-201.399704 31.729308-2.199293 0.876587-4.832967 1.759043-7.916674 3.077836-54.536215 93.237125-95.031389 132.767663-130.621199 131.19646-11.286054-0.49895-27.694661-7.044-32.973748-10.11988l-6.52157-6.196764-2.29517-4.353583c-3.07588-7.91863-3.954423-15.395054-2.197337-23.751977 4.838837-23.309771 29.907651-60.251638 82.686779-93.237126 8.356924-6.159587 27.430511-15.897917 45.020944-24.25484 13.311204-21.177004 19.45905-34.744531 36.341171-72.259702 19.102937-45.324228 36.505531-99.492589 47.500041-138.191543v-0.44025c-16.267727-53.219378-25.945401-89.310095-9.67376-147.80856 3.958337-16.71189 18.46702-33.864031 34.748444-33.864031h10.552304c10.115967 0 19.791684 3.520043 26.829814 10.552304 29.029107 29.031064 15.39114 103.824649 0.8805 162.323113-0.8805 2.63563-1.322707 4.832967-1.761 6.153717 17.59239 49.697378 45.400538 98.774492 73.108895 121.647926 11.436717 8.791304 22.638634 18.899444 36.71098 26.814161 19.791684-2.20125 37.517128-4.11487 55.547812-4.11487 54.540128 0 87.525615 9.67963 100.279169 30.351814 4.400543 7.034217 6.595923 15.389184 5.281043 24.1844-0.44025 10.996467-4.39663 21.112434-12.31526 29.031064z m-27.796407-36.748157c-4.394673-4.398587-17.024957-16.936907-78.601259-16.936907-3.073923 0-10.622744-0.784623-14.57521 3.612007 32.104987 14.072347 62.830525 24.757704 83.058545 24.757703 3.083707 0 5.72325-0.442207 8.356923-0.876586h1.759044c2.20125-0.8805 3.520043-1.324663 3.960293-5.71738-0.87463-1.324663-1.757087-3.083707-3.958336-4.838837z m-387.124553 63.041845c-9.237424 5.27713-16.71189 10.112054-21.112433 13.634053-31.226444 28.586901-51.018128 57.616008-53.217422 74.331812 19.789727-6.59788 45.737084-35.626987 74.329855-87.961952v-0.003913z m125.574957-297.822284l2.197336-1.761c3.079793-14.072347 5.232127-29.189554 7.87167-38.869184l1.318794-7.036174c4.39663-25.070771 2.71781-39.720334-4.76057-50.272637l-6.59788-2.20125a57.381208 57.381208 0 0 0-3.079794 5.27713c-7.474467 18.47289-7.063567 55.283661 3.0524 94.865072l-0.001956-0.001957z" fill="#525252"></path></symbol>
        <symbol id="icon-PDF2" viewBox="0 0 1024 1024"><path d="M204.8 0h477.866667l273.066666 273.066667v614.4c0 75.093333-61.44 136.533333-136.533333 136.533333H204.8c-75.093333 0-136.533333-61.44-136.533333-136.533333V136.533333C68.266667 61.44 129.706667 0 204.8 0z m477.866667 730.453333c20.48 0 68.266667 0 68.266666-47.786666 0-20.48-6.826667-47.786667-68.266666-47.786667-27.306667 0-54.613333 6.826667-81.92 6.826667-34.133333-27.306667-68.266667-61.44-88.746667-102.4 20.48-75.093333 20.48-122.88 6.826667-150.186667-6.826667-6.826667-20.48-13.653333-34.133334-13.653333-20.48 0-34.133333 6.826667-40.96 20.48-20.48 40.96 13.653333 116.053333 27.306667 150.186666-20.48 54.613333-40.96 109.226667-68.266667 163.84C273.066667 764.586667 273.066667 798.72 273.066667 812.373333c0 13.653333 6.826667 27.306667 20.48 34.133334 6.826667 6.826667 13.653333 6.826667 20.48 6.826666 34.133333 0 68.266667-34.133333 116.053333-109.226666 54.613333-20.48 102.4-40.96 157.013333-47.786667 27.306667 20.48 61.44 34.133333 95.573334 34.133333zM491.52 416.426667c6.826667 20.48 6.826667 47.786667 0 68.266666-13.653333-20.48-13.653333-40.96-13.653333-68.266666h13.653333z m-177.493333 395.946666c13.653333-20.48 27.306667-27.306667 47.786666-40.96-13.653333 20.48-27.306667 34.133333-47.786666 40.96z m184.32-204.8c13.653333 20.48 34.133333 47.786667 54.613333 68.266667H546.133333c-27.306667 6.826667-61.44 13.653333-88.746666 27.306667 13.653333-34.133333 27.306667-61.44 40.96-95.573334z m177.493333 68.266667c27.306667 0 34.133333 6.826667 34.133333 13.653333-6.826667 0-20.48 6.826667-27.306666 0-13.653333 0-27.306667-6.826667-40.96-13.653333h34.133333z" fill="#777777"></path><path d="M682.666667 0l273.066666 273.066667h-204.8c-40.96 0-68.266667-27.306667-68.266666-68.266667V0z" fill="#E0E0E0" opacity=".619"></path></symbol>
        <symbol id="icon-file-pdf1" viewBox="0 0 1024 1024"><path d="M491.8 512.2c-10-32-9.8-93.8-4-93.8 16.8 0 15.2 73.8 4 93.8z m-3.4 94.4c-15.4 40.4-34.6 86.6-56.8 125.4 36.6-14 78-34.4 125.8-43.8-25.4-19.2-49.8-46.8-69-81.6zM300.2 856.2c0 1.6 26.4-10.8 69.8-80.4-13.4 12.6-58.2 49-69.8 80.4zM624 320h272v656c0 26.6-21.4 48-48 48H176c-26.6 0-48-21.4-48-48V48C128 21.4 149.4 0 176 0h400v272c0 26.4 21.6 48 48 48z m-16 343.6c-40-24.4-66.6-58-85.4-107.6 9-37 23.2-93.2 12.4-128.4-9.4-58.8-84.8-53-95.6-13.6-10 36.6-0.8 88.2 16.2 154-23.2 55.2-57.4 129.2-81.6 171.6-0.2 0-0.2 0.2-0.4 0.2-54.2 27.8-147.2 89-109 136 11.2 13.8 32 20 43 20 35.8 0 71.4-36 122.2-123.6 51.6-17 108.2-38.2 158-46.4 43.4 23.6 94.2 39 128 39 58.4 0 62.4-64 39.4-86.8-27.8-27.2-108.6-19.4-147.2-14.4zM882 210L686 14c-9-9-21.2-14-34-14h-12v256h256v-12.2c0-12.6-5-24.8-14-33.8z m-148.2 510.6c8.2-5.4-5-23.8-85.6-18 74.2 31.6 85.6 18 85.6 18z"></path></symbol>
        <symbol id="icon-pdf" viewBox="0 0 1024 1024"><path d="M869.073 277.307H657.111V65.344l211.962 211.963z m-238.232 26.27V65.344l-476.498-0.054v416.957h714.73v-178.67H630.841z m-335.836 360.57c-5.07-3.064-10.944-5.133-17.61-6.201-6.67-1.064-13.603-1.6-20.81-1.6h-48.821v85.641h48.822c7.206 0 14.14-0.532 20.81-1.6 6.665-1.065 12.54-3.133 17.609-6.202 5.064-3.063 9.134-7.406 12.208-13.007 3.065-5.602 4.6-12.937 4.6-22.011 0-9.07-1.535-16.408-4.6-22.01-3.074-5.603-7.144-9.94-12.208-13.01zM35.82 541.805v416.904h952.358V541.805H35.821z m331.421 191.179c-3.6 11.071-9.343 20.879-17.209 29.413-7.874 8.542-18.078 15.408-30.617 20.61-12.544 5.206-27.747 7.807-45.621 7.807h-66.036v102.45h-62.831V607.517h128.867c17.874 0 33.077 2.6 45.62 7.802 12.541 5.207 22.745 12.076 30.618 20.615 7.866 8.538 13.604 18.277 17.21 29.212 3.6 10.943 5.401 22.278 5.401 34.018 0 11.477-1.8 22.752-5.402 33.819zM644.9 806.417c-5.343 17.61-13.408 32.818-24.212 45.627-10.807 12.803-24.283 22.879-40.423 30.213-16.146 7.343-35.155 11.007-57.03 11.007h-123.26V607.518h123.26c18.41 0 35.552 2.941 51.428 8.808 15.873 5.869 29.618 14.671 41.22 26.412 11.608 11.744 20.674 26.411 27.217 44.02 6.535 17.61 9.803 38.288 9.803 62.035 0 20.81-2.67 40.02-8.003 57.624z m245.362-146.07h-138.07v66.03h119.66v48.829h-119.66v118.058h-62.83V607.518h200.9v52.829h-0.001z m-318.2 25.611c-6.402-8.266-14.877-14.604-25.412-19.01-10.544-4.402-23.551-6.602-39.019-6.602h-44.825v180.088h56.029c9.07 0 17.872-1.463 26.415-4.401 8.535-2.932 16.14-7.802 22.812-14.609 6.665-6.8 12.007-15.667 16.007-26.61 4.003-10.94 6.003-24.275 6.003-40.021 0-14.408-1.4-27.416-4.202-39.019-2.8-11.607-7.406-21.542-13.808-29.816z m0 0"></path></symbol>
        <symbol id="icon-PDF1" viewBox="0 0 1024 1024"><path d="M261.334226 617.981674h-25.256861v86.490464h24.742581q50.285153 0 50.342295-43.759512 0-42.730952-49.828015-42.730952zM562.862289 642.804254q-24.228301-22.411178-62.970725-22.39975h-30.971083v174.558052h31.142509q40.650975 0 63.827859-24.216872t23.154028-65.576411q0-39.95384-24.182588-62.365019z"></path><path d="M1007.200187 347.127554L675.912456 16.685528a57.142219 57.142219 0 0 0-40.353835-16.685528H57.142219a57.142219 57.142219 0 0 0-57.142219 57.142219v909.704133a57.142219 57.142219 0 0 0 57.142219 57.14222h909.704133a57.142219 57.142219 0 0 0 57.14222-57.14222V387.584246a57.142219 57.142219 0 0 0-16.788385-40.456692zM341.001908 724.460486q-30.18252 24.788295-75.507728 23.782592h-29.416815v93.4161h-57.027935V573.696454h92.204685q99.998884 0 99.987456 84.764769-0.057142 41.176683-30.239663 65.999263z m266.145602 79.564826q-39.999554 37.633866-103.107421 37.633866h-92.204685V573.696454h92.570395q142.729836 0 142.718407 130.604257-0.022857 62.090736-39.976696 99.724601z m237.860202-183.620808h-95.678932v68.844946h87.999018v46.70805h-87.999018v105.701678h-57.14222V573.696454h152.821152zM628.530128 395.469872V60.033616l335.436256 335.436256z"></path></symbol>
        <symbol id="icon-file-pdf2" viewBox="0 0 1024 1024"><path d="M917.7088 366.2848h-26.3168l1.3824-96.768a23.7568 23.7568 0 0 0-6.144-15.2576L660.5312 6.8608A20.1216 20.1216 0 0 0 646.0416 0h-473.088a40.96 40.96 0 0 0-40.2944 40.1408v326.144h-26.368c-14.592 0-28.672 6.0416-38.912 16.7936-10.3936 10.752-16.1792 25.344-16.1792 40.6016v298.496c0 31.6416 24.6784 57.344 55.0912 57.344h26.368v204.288A40.96 40.96 0 0 0 173.056 1024h679.8336c21.248 0 39.936-18.0224 39.936-40.1408v-204.288h24.9344c30.4128 0 55.0912-25.7536 55.0912-57.4464v-298.496c0-15.1552-5.7856-29.7984-16.128-40.5504a53.9648 53.9648 0 0 0-38.912-16.7936zM202.24 70.5536h356.1472v234.3424a20.48 20.48 0 0 0 5.632 14.1824c3.6352 3.7888 8.5504 5.888 13.6704 5.888h243.6608v41.3184H202.24V70.5536z m0 882.8928v-173.9264h619.1104v173.9264H202.24zM629.2992 77.824l19.712 22.2208 132.096 146.0736 7.3216 8.8576h-135.0144c-10.24 0-16.64-1.6896-19.3536-5.12-2.7136-3.328-4.3008-8.704-4.7616-16.0256V77.824zM153.6 728.6784v-307.2h98.2016c37.1712 0 61.44 1.536 72.704 4.608 17.408 4.608 31.9488 14.6432 43.6736 30.1056 11.6736 15.4112 17.5616 35.328 17.5616 59.8016 0 18.8416-3.3792 34.7136-10.1376 47.616-6.7584 12.8-15.36 22.8864-25.7536 30.208a88.064 88.064 0 0 1-31.744 14.592c-14.592 2.9184-35.7376 4.4032-63.4368 4.4032h-39.8848v115.8656H153.6z m61.184-255.232v87.1936h33.4848c24.1152 0 40.2432-1.6384 48.384-4.8128a40.2432 40.2432 0 0 0 26.0096-39.0144 39.9872 39.9872 0 0 0-9.728-27.648 42.1376 42.1376 0 0 0-24.576-13.6192c-7.2704-1.3824-21.9648-2.048-44.032-2.048h-29.5424z m206.848-51.968h111.8208c25.2416 0 44.4416 1.9456 57.7024 5.888 17.7664 5.2736 32.9728 14.7456 45.6704 28.2624 12.6464 13.568 22.3232 30.1568 28.928 49.7664 6.656 19.6608 9.9328 43.8272 9.9328 72.6016 0 25.2928-3.072 47.104-9.3184 65.3824-7.5776 22.3744-18.432 40.448-32.4608 54.272-10.5984 10.496-24.9344 18.688-43.008 24.576-13.4656 4.3008-31.5392 6.4512-54.1184 6.4512H421.632v-307.2zM482.816 473.4464v203.4688h45.6704c17.1008 0 29.44-0.9728 37.0176-2.9184 9.9328-2.56 18.176-6.7584 24.6784-12.8 6.5536-5.9904 11.9296-15.872 16.0256-29.6448 4.1472-13.7728 6.1952-32.512 6.1952-56.2688 0-23.7568-2.048-41.984-6.144-54.6816a70.5024 70.5024 0 0 0-17.408-29.7472 57.9584 57.9584 0 0 0-28.3136-14.4896c-8.5504-1.9456-25.2928-2.9184-50.176-2.9184H482.816z m231.0656 255.232v-307.2H921.6v51.968h-146.5344v72.704h126.464v51.968h-126.464v130.56h-61.184z" fill="#555555"></path></symbol>
        <symbol id="icon-PDF" viewBox="0 0 1024 1024"><path d="M913.3568 946.681173H127.290027V72.87808H750.421333l162.952534 200.895147v672.907946h-0.017067zM187.589973 886.388053h665.47712V295.144107l-131.396266-161.97632H187.589973v753.220266z m0 0" fill="#231815"></path><path d="M718.721707 637.87008c-39.058773-2.894507-76.6464-17.3568-107.021654-43.400533-59.32032 13.01504-115.718827 31.829333-172.127573 54.975146-44.84096 79.561387-86.787413 120.050347-122.95168 120.050347-7.22944 0-15.909547-1.450667-21.691733-5.7856-15.91296-7.232853-24.589653-23.145813-24.589654-39.048533 0-13.021867 2.88768-49.19296 140.311894-108.48256 31.80544-57.862827 56.395093-117.172907 76.649813-179.36384-17.3568-34.7136-54.95808-120.057173-28.924587-163.44064 8.669867-15.916373 26.036907-24.593067 44.84096-23.145814 14.462293 0 28.924587 7.232853 37.594454 18.804054 18.814293 26.04032 17.363627 80.994987-7.232854 162.000213 23.15264 43.393707 53.527893 82.438827 89.685334 115.718827 30.378667-5.789013 60.74368-10.134187 91.12576-10.134187 67.979947 1.44384 78.10048 33.28 76.66688 52.063573-0.003413 49.189547-47.732053 49.189547-72.33536 49.189547zM313.729707 727.552l4.34176-1.467733c20.247893-7.222613 36.15744-21.681493 47.732053-40.48896-21.701973 8.68352-39.058773 23.16288-52.073813 41.956693z m192.375466-433.937067h-4.348586c-1.44384 0-4.334933 0-5.778774 1.45408-5.789013 24.582827-1.437013 50.623147 8.686934 73.765547 8.669867-24.589653 8.669867-50.633387 1.440426-75.219627z m10.12736 209.73568l-1.45408 2.89792-1.447253-1.450666c-13.021867 33.25952-27.480747 66.546347-43.39712 98.3552l2.894507-1.440427v2.880853c31.83616-11.578027 66.53952-21.681493 98.368853-28.910933l-1.457493-1.45408h4.34176c-21.705387-21.712213-41.946453-46.29504-57.849174-70.877867z m196.7104 76.66688c-13.01504 0-24.58624 0-37.608106 2.89792 14.45888 7.215787 28.924587 10.103467 43.383466 11.557547 10.144427 1.450667 20.25472 0 28.931414-2.88768 0-4.352-5.782187-11.567787-34.706774-11.567787z m0 0"></path></symbol>
        <symbol id="icon-PDFtubiao" viewBox="0 0 1024 1024"><path d="M192 384h640a42.666667 42.666667 0 0 1 42.666667 42.666667v362.666666a42.666667 42.666667 0 0 1-42.666667 42.666667H192v106.666667a21.333333 21.333333 0 0 0 21.333333 21.333333h725.333334a21.333333 21.333333 0 0 0 21.333333-21.333333V308.821333L949.909333 298.666667h-126.528A98.048 98.048 0 0 1 725.333333 200.618667V72.661333L716.714667 64H213.333333a21.333333 21.333333 0 0 0-21.333333 21.333333v298.666667zM128 832H42.666667a42.666667 42.666667 0 0 1-42.666667-42.666667V426.666667a42.666667 42.666667 0 0 1 42.666667-42.666667h85.333333V85.333333a85.333333 85.333333 0 0 1 85.333333-85.333333h530.026667L1024 282.453333V938.666667a85.333333 85.333333 0 0 1-85.333333 85.333333H213.333333a85.333333 85.333333 0 0 1-85.333333-85.333333v-106.666667zM88.469333 472.490667V746.666667h44.928v-105.216h67.968c66.816 0 100.224-28.416 100.224-84.864 0-56.064-33.408-84.096-99.456-84.096H88.469333z m44.928 38.4h65.28c19.584 0 34.176 3.456 43.392 10.752 9.216 6.912 14.208 18.432 14.208 34.944 0 16.512-4.608 28.416-13.824 35.712-9.216 6.912-23.808 10.752-43.776 10.752h-65.28v-92.16z m206.592-38.4V746.666667h100.224c44.544 0 77.952-12.288 100.992-36.864 21.888-23.424 33.024-56.832 33.024-100.224 0-43.776-11.136-77.184-33.024-100.224-23.04-24.576-56.448-36.864-100.992-36.864h-100.224z m44.928 38.4h46.848c34.176 0 59.136 7.68 74.88 23.424 15.36 15.36 23.04 40.704 23.04 75.264 0 33.792-7.68 58.752-23.04 74.88-15.744 15.744-40.704 23.808-74.88 23.808h-46.848v-197.376z m231.552-38.4V746.666667h44.928v-121.344h134.016v-38.4h-134.016v-76.032h142.08v-38.4h-187.008z" fill="#EA4318"></path></symbol>
      </svg>

      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M98PRKMR" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
      </noscript>

      <h1 style={{ display: 'none' }}>CVD rough diamond, CVD polished diamond, CVD diamond jewelry Supplier - Ningbo Crysdiam</h1>

      {/* ==================== HEADER (same as contact) ==================== */}
      <div className="solarsun_head em40_header_area_main">
        <div className="solarsun-header-top">
          <div className="container">
            <div className="row">
              <div className="col-xs-12 col-lg-6 col-xl-8 col-md-12 col-sm-12">
                <div className="top-address text-left">
                  <p>
                    <a aria-label="No.998, Zhongguan Road, Zhenhai District, Ningbo, China">
                      <i className="qico qico-address"></i>
                      No.998, Zhongguan Road, Zhenhai District, Ningbo, China
                    </a>
                    <a href="tel:12345678" aria-label="+86 13515887660">
                      <i className="qico qico-shouji2"></i>
                      +86 13515887660
                    </a>
                    <a href="mailto:contact@dialabshm.invalid" aria-label="trade@crysdiam.com">
                      <i className="qico qico-youxiang"></i>
                      trade@crysdiam.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="col-xs-12 col-lg-6 col-xl-4 col-md-12 col-sm-12">
                <div className="top-right-menu">
                  <div className="top-right-menu__item">
                    <div className="em-quearys-top search-box">
                      <div className="em-top-quearys-area">
                        <div className="em-header-quearys">
                          <div className="em-quearys-menu">
                            <i className="qico qico-search3 t-quearys"></i>
                          </div>
                        </div>
                        <div className="em-quearys-inner">
                          <div className="em-quearys-form search-box-only">
                            <form className="top-form-control" action="javascript:void(0)" method="post">
                              <input type="text" placeholder="Type Your Keyword" name="keys" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                              <button className="top-quearys-style submit_btn" type="submit">
                                <i className="qico qico-right2"></i>
                              </button>
                            </form>
                            <div className="em-header-quearys-close text-center mrt10">
                              <div className="em-quearys-menu">
                                <i className="qico qico-guanbi t-close"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="top-right-menu__divider"></div>
                  <div className="top-right-menu__item">
                    <div className="lang-selector header-lang">
                      <div className="current-lang" onClick={() => setLangOpen(!langOpen)}>
                        <img src="https://shopcdnpro.grainajz.com/tpl-common/common/images/flags.png" width="30" height="20" alt="EN" style={{ objectPosition: '-384px -38px' }} />
                        <em>EN</em>
                        <i className="qico qico-down4"></i>
                      </div>
                      {langOpen && (
                        <div className="lang-box">
                          <ul className="lang-list">
                            {languages.map((lang) => (
                              <li key={lang.code}>
                                <a href={lang.url} data-lang={lang.code} aria-label={lang.code} rel="nofollow">
                                  <img src="https://shopcdnpro.grainajz.com/tpl-common/common/images/flags.png" alt={lang.code} width="30" height="20" style={{ objectPosition: lang.flagPos }} />
                                  {lang.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="top-right-menu__divider"></div>
                  <div className="top-right-menu__item">
                    <ul className="social-icons text-right text_m_center">
                      {socialLinks.map((social) => (
                        <li key={social.name}>
                          <a href={social.url} aria-label={social.name} rel="nofollow" target="_blank">
                            <i className={`iconfont ${social.icon}`}></i>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="solarsun-main-menu one_page hidden-xs hidden-sm witr_h_h10" style={{ zIndex: 1000 }}>
          <div className="solarsun_nav_area scroll_fixed postfix">
            <div className="container">
              <div className="row logo-left">
                <div className="col-md-2 col-sm-3 col-xs-4">
                  <div className="logo">
                    <Link className="main_sticky_main_l" href="/" title="Ningbo Crysdiam Technology Co., Ltd.">
                      <img src="https://shopcdnpro.grainajz.com/category/43456/877/e59a5f2c6699721ef8d26dce1c89456c/logo%E6%A8%AA%E7%89%88.png" alt="Ningbo Crysdiam Technology Co., Ltd." width="200" height="60" />
                    </Link>
                    <Link className="main_sticky_l" href="/" title="Ningbo Crysdiam Technology Co., Ltd.">
                      <img src="https://shopcdnpro.grainajz.com/templates/43456/877/d1640a32-5521-4efd-8b1b-dda8c6ee8a1f-logo%20png%E6%96%87%E4%BB%B6-%E8%8B%B1%E6%96%87.png" alt="index-0" width="200" height="60" />
                    </Link>
                  </div>
                </div>
                <div className="col-md-10 col-sm-9 col-xs-8">
                  <div className="tx_mmenu_together">
                    <nav className="solarsun_menu">
                      <ul className="sub-menu">
                        {navItems.map((item, idx) => (
                          <li key={idx} className={item.sub ? 'menu-item-has-children' : ''}>
                            {item.sub ? (
                              <>
                                <a href={item.href} aria-label={item.name}>
                                  {item.name}
                                  <i className="qico qico-down2"></i>
                                </a>
                                <ul className="sub-menu">
                                  {item.sub.map((subItem, subIdx) => (
                                    <li key={subIdx}>
                                      <Link href={subItem.href} aria-label={subItem.name}>
                                        {subItem.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </>
                            ) : (
                              <Link href={item.href} aria-label={item.name}>
                                {item.name}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                    <div className="donate-btn-header">
                      <a className="dtbtn cd-popup-trigger" href="javascript:void(0)" aria-label="Get a Quote" onClick={() => setIsPopupOpen(true)}>
                        Get a Quote
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu (simplified) */}
      <div className="solarsun_head mobile_logo_area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="mobilemenu_con">
                <div className="mobile_menu_logo text-center">
                  <Link href="/" title="Ningbo Crysdiam Technology Co., Ltd." aria-label="Ningbo Crysdiam Technology Co., Ltd.">
                    <img src="https://shopcdnpro.grainajz.com/category/43456/877/e59a5f2c6699721ef8d26dce1c89456c/logo%E6%A8%AA%E7%89%88.png" alt="Ningbo Crysdiam Technology Co., Ltd." width="150" height="45" />
                  </Link>
                </div>
                <div className="mobile_menu_option">
                  <div className="mobile_menu_o mobile_opicon">
                    <i className="qico qico-caidan openclass"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== POPUP INQUIRY FORM ==================== */}
      {isPopupOpen && (
        <section className="click-popup custom-pop-inquiry">
          <div className="div_info">
            <a href="#" className="cd-popup-close img-replace qico qico-guanbi" onClick={() => setIsPopupOpen(false)}></a>
            <div className="crm_inquiry_form_boxcustom_inquiry_form_1725432912886051">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12 inqury_title_box text-center">
                    <h2 className="inqury_title_text" style={{ marginBottom: '10px' }}>Send Us Your Inquiry</h2>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <form onSubmit={handleSubmit} className="inqury-form form" id="inqury-form" noValidate>
                      <input type="hidden" name="form_id" value="25058500301787" />
                      <input type="hidden" value="CVD rough diamond, CVD polished diamond, CVD diamond jewelry Supplier - Ningbo Crysdiam" id="pagetitle" name="pagetitle" />
                      <div className="input-wrap text-wrap full">
                        <div className="input-label required">Name</div>
                        <div className="input-wrap-box">
                          <input name="name" type="text" className="one-line-input" placeholder="Please enter your name" required maxLength={100} value={formData.name} onChange={handleInputChange} />
                          <div className="char-count">0/100</div>
                        </div>
                      </div>
                      <div className="input-wrap text-wrap full">
                        <div className="input-label required">Email</div>
                        <div className="input-wrap-box">
                          <input name="email" type="text" className="one-line-input" placeholder="Please enter your email address" required maxLength={100} value={formData.email} onChange={handleInputChange} />
                          <div className="char-count">0/100</div>
                        </div>
                      </div>
                      <div className="input-wrap text-wrap full">
                        <div className="input-label required">Phone Number</div>
                        <div className="input-wrap-box">
                          <input name="phone" type="text" className="one-line-input" placeholder="Please enter your number" required maxLength={100} value={formData.phone} onChange={handleInputChange} />
                          <div className="char-count">0/100</div>
                        </div>
                      </div>
                      <div className="input-wrap text-wrap full">
                        <div className="input-label required">Company Name</div>
                        <div className="input-wrap-box">
                          <input name="company" type="text" className="one-line-input" placeholder="Please enter your company name" required maxLength={200} value={formData.company} onChange={handleInputChange} />
                          <div className="char-count">0/200</div>
                        </div>
                      </div>
                      <div className="input-wrap text-wrap full">
                        <div className="input-label required">Country</div>
                        <div className="input-wrap-box">
                          <input name="country" type="text" className="one-line-input" placeholder="Please enter your country" required maxLength={100} value={formData.country} onChange={handleInputChange} />
                          <div className="char-count">0/100</div>
                        </div>
                      </div>
                      <div className="input-wrap singel-select full">
                        <div className="input-label required">Interested Products</div>
                        <select name="product" className="selectpicker" required value={formData.product} onChange={handleInputChange}>
                          <option value="">Please choose your interested product</option>
                          <option value="CVD Rough/Polished Diamond">CVD Rough/Polished Diamond</option>
                          <option value="CVD Diamond Jewelry">CVD Diamond Jewelry</option>
                          <option value="CVD Diamond Material">CVD Diamond Material</option>
                          <option value="CVD Diamond Seed">CVD Diamond Seed</option>
                          <option value="Equipment">Equipment</option>
                        </select>
                      </div>
                      <div className="input-wrap textarea-wrap full">
                        <div className="input-label">Comments</div>
                        <textarea name="comments" cols={30} rows={10} className="textarea-input" maxLength={1000} placeholder="Please enter your comments" value={formData.comments} onChange={handleInputChange}></textarea>
                        <span className="char-count">0/1000</span>
                      </div>
                      <div className="input-wrap full">
                        <div className="text-center">
                          <button type="submit" className="inqury_submit submit create-form-submit">Submit</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== BANNER SWIPER ==================== */}
      <div id="bobo-banner">
        <div className="swiper">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <picture>
                <source media="(max-width: 480px)" srcSet="https://shopcdnpro.grainajz.com/category/43456/877/ac90600681ce49bb557c059662b6ff33/%E7%8B%AC%E7%AB%8B%E7%AB%99banner%20%E6%8B%B7%E8%B4%9D.jpg?x-oss-process=image/resize,w_480,limit_0" />
                <source media="(max-width: 768px)" srcSet="https://shopcdnpro.grainajz.com/category/43456/877/ac90600681ce49bb557c059662b6ff33/%E7%8B%AC%E7%AB%8B%E7%AB%99banner%20%E6%8B%B7%E8%B4%9D.jpg?x-oss-process=image/resize,w_768,limit_0" />
                <source media="(max-width: 1200px)" srcSet="https://shopcdnpro.grainajz.com/category/43456/877/ac90600681ce49bb557c059662b6ff33/%E7%8B%AC%E7%AB%8B%E7%AB%99banner%20%E6%8B%B7%E8%B4%9D.jpg?x-oss-process=image/resize,w_1200,limit_0" />
                <img src="https://shopcdnpro.grainajz.com/category/43456/877/ac90600681ce49bb557c059662b6ff33/%E7%8B%AC%E7%AB%8B%E7%AB%99banner%20%E6%8B%B7%E8%B4%9D.jpg" alt="index-1" width="1920" height="809" />
              </picture>
              <a href="/contact"><div className="t"></div></a>
            </div>
            <div className="swiper-slide">
              <img src="https://shopcdnpro.grainajz.com/category/43456/877/da960979e19046e1ea95eb3eccb047f9/1-1-1.jpg" alt="CVD rough diamond, CVD polished diamond, CVD diamond jewelry Supplier - Ningbo Crysdiam" width="1920" height="809" />
              <a href="/diamond"><div className="t"></div></a>
            </div>
            <div className="swiper-slide">
              <img src="https://shopcdnpro.grainajz.com/category/43456/877/034b6f972d3d95c7e132ff290f3ba225/1-1-2.jpg" alt="CVD rough diamond, CVD polished diamond, CVD diamond jewelry Supplier - Ningbo Crysdiam" width="1920" height="809" />
              <a href="/diamond"><div className="t"></div></a>
            </div>
            <div className="swiper-slide">
              <img data-src="https://shopcdnpro.grainajz.com/category/43456/877/0aa6fdb2ca233295e421db9c606a78c6/1-1-3.jpg" alt="CVD rough diamond, CVD polished diamond, CVD diamond jewelry Supplier - Ningbo Crysdiam" width="1920" height="809" />
              <a href="/diamond-material"><div className="t"></div></a>
            </div>
          </div>
          <div className="swiper-button-prev"><i className="qico qico-left3"></i></div>
          <div className="swiper-button-next"><i className="qico qico-right3"></i></div>
          <div className="swiper-pagination"></div>
        </div>
      </div>

      {/* ==================== OUR PRODUCTS SECTION ==================== */}
      <div className="sutong-cases">
        <div className="container" style={{ maxWidth: '1920px' }}>
          <div className="top">
            <div className="t wow fadeInLeft">
              <h3>Our Products</h3>
            </div>
            <div className="txt wow fadeInRight">
              <p>Crysdiam is specialized in industrial production of CVD lab-grown diamonds, which are not only used for manufacturing exquisite jewelry, but also widely used in many high-tech fields such as optics, ultra precision machining, microelectronics, etc.</p>
            </div>
          </div>
          <ul>
            {products.map((product, idx) => (
              <li key={idx} className="wow fadeInUp" data-wow-delay="0.2s">
                <Link href={product.href} aria-label={product.name}>
                  <img src={product.img} alt={product.name} width="800" height="800" />
                  <div className="txt">
                    <h6>{product.name}</h6>
                    <p>{product.desc}</p>
                    <div className="more"><i className="qico qico-right2"></i>More information</div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ==================== ABOUT US SECTION ==================== */}
      <div className="jwell-company_intro">
        <img src="https://shopcdnpro.grainajz.com/category/43456/877/077ffb90466d519cbde9e69353963db6/%E6%9C%AA%E6%A0%87%E9%A2%98-1.png" alt="We grow New Brilliance Diamond for you!" width="1024" height="682" />
        <div className="txt">
          <em>ABOUT US</em>
          <h5>We grow New Brilliance Diamond for you!</h5>
          <div className="t">
            Established in 2013, Ningbo Crysdiam Technology Co., Ltd. is specialized in industrial production and high-end application R&amp;D of CVD lab-grown diamonds. It ranks as a leading producer in terms of production scale and technological level.
          </div>
          <Link className="more" href="/about">Read More</Link>
        </div>
      </div>

      {/* ==================== STATS COUNTERS ==================== */}
      <div className="bobo-indicator">
        <div className="container">
          <ul>
            {stats.map((stat, idx) => (
              <li key={idx} className="wow fadeInUp" data-wow-delay="0.2s">
                <h5>
                  <span className="counter">{stat.value}</span>
                  <span className="icon">{stat.suffix}</span>
                </h5>
                <p>{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ==================== WHY CHOOSE US ==================== */}
      <div className="ntwas-company_intro" style={{ backgroundImage: 'url()' }}>
        <div className="container">
          <div className="txt">
            <p><em></em></p>
            <h3>Why Choose Us？</h3>
            <div className="t">
              <div className="rich-text">
                <p>With a highly equipped state-of-the-art factory and completely vertically integrated supply chain, Crysdiam can not only provide customized products according to the needs of our clients, but also offer high-quality lab-grown diamonds in calibrated sizes, effectively meeting the needs of jewelry manufacturing and various industrial applications.</p>
              </div>
            </div>
            <Link className="more" href="/about">Read More</Link>
          </div>
          <div className="pic">
            <ul>
              <li><img src="https://shopcdnpro.grainajz.com/category/43456/877/1a176db8515337474a03c947a81ee49e/1-3-1.jpg" alt="index-2" /></li>
              <li><img src="https://shopcdnpro.grainajz.com/templates/43456/877/ed1e9db4-8d6f-416c-bdfc-188558085682-1-3-2.jpg" alt="index-3" /></li>
              <li><img src="https://shopcdnpro.grainajz.com/category/43456/877/442b5226eafd84356787b713fed01837/4-3%E5%88%87%E5%89%B2.jpg" alt="index-4" /></li>
              <li><img src="https://shopcdnpro.grainajz.com/category/43456/877/19b463eae24e909da738a9ea5c8da2f1/4-4%E6%89%93%E7%A3%A8.jpg" alt="index-5" /></li>
            </ul>
          </div>
        </div>
      </div>

      {/* ==================== GLOBAL NETWORK ==================== */}
      <div className="about-us-global">
        <div className="container">
          <h3>Our Global Network</h3>
          <p>Crysdiam has set up a global sales network covering major trade centers around the world. Our production headquarters is located in Ningbo, China, <br />and have sales offices and service teams in Hong Kong (China), Shenzhen (China), Dubai (UAE), and New York (United States).</p>
          <div className="pic">
            <img src="https://shopcdnpro.grainajz.com/category/43456/877/bf44aff452e9ebe4f7082a347057feb1/5.png" alt="Our Global Network" />
          </div>
        </div>
      </div>

      {/* ==================== SIDE BAR (fixed) ==================== */}
      <div id="huake-side-bar" className="huake-side-bar">
        <Link href="/contact" className="text dtbtn cd-popup-trigger" onClick={() => setIsPopupOpen(true)}>
          <img src="https://shopcdnpro.grainajz.com/category/43456/877/21a68e3c747e541b8fbd97e42e206a9d/9b062389d5bd508053f0e56cd6079d4b1b1456faaea289557b824abc79b05da1.png" alt="Inquiry" />
          <span>Inquiry</span>
        </Link>
        <a href="mailto:contact@dialabshm.invalid" rel="nofollow" aria-label="Email" className="text">
          <img src="https://shopcdnpro.grainajz.com/category/43456/877/b6afa91d9961e75d3fc5a93b3cdeb340/848a08f29dbbb5395d0480d3156a00577f35a86f24a9dca2f169bd67b065f92f_%E5%89%AF%E6%9C%AC.png" alt="Email" />
          <span>Email</span>
        </a>
        <a href="https://api.whatsapp.com/send?phone=85256072498" rel="nofollow" aria-label="WhatsApp" className="text" target="_blank">
          <img src="https://shopcdnpro.grainajz.com/category/43456/877/87074735caa2751293ff7a7eb2b989a1/2dc16cc7a53ad481fa93bd7f75ac312e7bd733f19622f6aedf0fad3ecaaf5a8c.png" alt="WhatsApp" />
          <span>WhatsApp</span>
        </a>
        <a rel="nofollow" aria-label="WeChat" className="wx">
          <img src="https://shopcdnpro.grainajz.com/category/43456/877/67345f2d769bd7a235b423f8879572a2/21545057d4d7501f2c32b733321c4a859e0d03d35f45d0873b8ebcb17b969e56.png" alt="WeChat" />
          <span>WeChat</span>
          <div className="wx-box">
            <div className="box">
              <img src="https://shopcdnpro.grainajz.com/category/43456/877/265b81eca8469c37ac81d48abf4f260d/WeChat%E4%BA%8C%E7%BB%B4%E7%A0%81.jpg" alt="WeChat QR" />
            </div>
            <div className="arrowPanel">
              <div className="arrow01"></div>
              <div className="arrow02"></div>
            </div>
          </div>
        </a>
        <a href="javascript:;" rel="nofollow" aria-label="Top" id="gotop">
          <img src="https://shopcdnpro.grainajz.com/category/43456/877/3418af66611621d287d36d822f12e93d/2cc033fdb82f356ca67410e71652b236d8a8aae1a096030647fcda84cf05dd43_%E5%89%AF%E6%9C%AC.png" alt="Top" />
          <span>Top</span>
        </a>
      </div>

      {/* ==================== INQUIRY BANNER ==================== */}
      <div className="arshine2-inquiry arshine2-foot_top" style={{ backgroundImage: "url('https://shopcdnpro.grainajz.com/category/43456/877/da782e838079bc32d270f86e7438ab11/1-1.jpg')" }}>
        <div className="container">
          <div className="tit wow fadeInLeft">
            <h5>Explore our extensive lab-grown diamond inventory now!</h5>
            <p>White and fancy color lab-grown diamonds in various sizes and shapes;<br />
              Offered as certified/uncertified stones, matched pairs, and calibrated parcels.<br /></p>
          </div>
          <a className="wow fadeInRight" href="https://www.crysdiam-intl.com/" rel="nofollow" target="_blank">LOGIN</a>
        </div>
      </div>

      {/* ==================== FOOTER ==================== */}
      <div className="solarsun_foot witrfm_area">
        <div className="footer-middle">
          <div className="container">
            <div className="row">
              <div className="col-sm-12 col-md-6 col-lg-4">
                <div className="widget widget_twr_description_widget">
                  <div className="solarsun-description-area">
                    <Link href="/">
                      <img src="https://shopcdnpro.grainajz.com/877/upload/sort/0dc863dfafb06b65160993c111f8408bc176d7c5345b3a4a912b2fe2fd7fc01a.png" alt="logo" width="200" height="60" />
                    </Link>
                    <p>As a leading CVD lab-grown diamond producer, Crysdiam is providing high-quality products used in jewelry industry and various high-tech fields.</p>
                    <div className="social-icons">
                      {socialLinks.map((social) => (
                        <a key={social.name} href={social.url} aria-label={social.name} rel="nofollow" target="_blank">
                          <i className={`iconfont ${social.icon}`}></i>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-2">
                <div className="widget widget_nav_menu">
                  <h2 className="widget-title">Quick Links</h2>
                  <div className="menu-our-service-container">
                    <ul className="menu">
                      {quickLinks.map((link, idx) => (
                        <li key={idx}>
                          <Link href={link.href} aria-label={link.name}>{link.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="widget about_us">
                  <h2 className="widget-title">Contact Us</h2>
                  <div className="about-footer">
                    <div className="footer-widget address">
                      <div className="footer-address">
                        <div className="footer_s_inner">
                          <div className="footer-sociala-icon"><i className="qico qico-address"></i></div>
                          <div className="footer-sociala-info"><p>No.998, Zhongguan Road, Zhenhai District, Ningbo, China</p></div>
                        </div>
                        <div className="footer_s_inner">
                          <div className="footer-sociala-icon"><i className="qico qico-shouji2"></i></div>
                          <div className="footer-sociala-info"><p><a href="tel:12345678">+86 13515887660</a></p></div>
                        </div>
                        <div className="footer_s_inner">
                          <div className="footer-sociala-icon"><i className="qico qico-youxiang"></i></div>
                          <div className="footer-sociala-info"><p><a href="mailto:contact@dialabshm.invalid">trade@crysdiam.com</a></p></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-3">
                <div className="widget widget_media_gallery">
                  <h2 className="widget-title">Recent Post</h2>
                  <div>
                    {recentPosts.map((post, idx) => (
                      <figure className="gallery-item" key={idx}>
                        <div className="gallery-icon landscape">
                          <Link href={post.url}>
                            <img src={post.img} alt="image" width="100" height="80" />
                          </Link>
                        </div>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-6">
                <div className="copy-right-text">
                  <p>Copyright © Ningbo Crysdiam Technology Co., Ltd. All Rights Reserved | <Link href="/privacy">Privacy Policy</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* External Scripts */}
      <script src="https://stayreal.xiaoman.cn/chat/js/main.js?siteid=877" defer></script>
      <script src="https://shopcdnpro.grainajz.com/tpl-common/common/js/wow.js" defer></script>
      <script src="https://shopcdnpro.grainajz.com/tpl-common/common/js/theme-pluginjs.js" defer></script>
      <script src="https://shopcdnpro.grainajz.com/inst/Solarsun/877/43456/sections/solarsun_head/index.js" defer></script>
      <script src="https://shopcdnpro.grainajz.com/tpl-common/common/js/bootstrap-select.min.js" defer></script>
      <script src="https://shopcdnpro.grainajz.com/tpl-common/common/js/jquery.counterup.js" defer></script>

      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; padding: 0 15px; }
        .row { display: flex; flex-wrap: wrap; margin: 0 -15px; }
        .col-xs-12, .col-sm-12, .col-md-6, .col-lg-4, .col-lg-2, .col-lg-3, .col-md-2, .col-sm-3, .col-xs-4, .col-md-10, .col-sm-9, .col-xs-8, .col-lg-12, .col-xl-8, .col-xl-4 { padding: 0 15px; }
        .col-xs-12 { flex: 0 0 100%; max-width: 100%; }
        .col-lg-6 { flex: 0 0 50%; max-width: 50%; }
        .col-xl-8 { flex: 0 0 66.6667%; max-width: 66.6667%; }
        .col-xl-4 { flex: 0 0 33.3333%; max-width: 33.3333%; }
        .col-md-6 { flex: 0 0 50%; max-width: 50%; }
        .col-lg-4 { flex: 0 0 33.3333%; max-width: 33.3333%; }
        .col-lg-2 { flex: 0 0 16.6667%; max-width: 16.6667%; }
        .col-lg-3 { flex: 0 0 25%; max-width: 25%; }
        .col-md-2 { flex: 0 0 16.6667%; max-width: 16.6667%; }
        .col-sm-3 { flex: 0 0 25%; max-width: 25%; }
        .col-xs-4 { flex: 0 0 33.3333%; max-width: 33.3333%; }
        .col-md-10 { flex: 0 0 83.3333%; max-width: 83.3333%; }
        .col-sm-9 { flex: 0 0 75%; max-width: 75%; }
        .col-xs-8 { flex: 0 0 66.6667%; max-width: 66.6667%; }
        .col-lg-12 { flex: 0 0 100%; max-width: 100%; }
        .text-left { text-align: left; }
        .text-right { text-align: right; }
        .text-center { text-align: center; }
        @media (max-width: 767px) {
          .hidden-xs { display: none; }
          .text_m_center { text-align: center; }
        }
        @media (min-width: 768px) and (max-width: 991px) {
          .hidden-sm { display: none; }
        }
        .mrt10 { margin-top: 10px; }
        .qico, .iconfont { font-family: 'qico', 'iconfont'; }
      `}</style>
    </>
  );
}
