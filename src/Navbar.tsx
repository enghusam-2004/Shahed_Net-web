import React, { useState } from "react";
import { Phone, Globe, Shield, Settings, LogOut, Menu, X, Facebook, Instagram, ShoppingBag } from "lucide-react";
import { SupportedLanguage } from "./types";

interface NavbarProps {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  onAdminClick: () => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({
  lang,
  setLang,
  onAdminClick,
  isAdminLoggedIn,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Dynamic Logo Brand Brand */}
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 bg-white rounded-xl p-1.5 flex items-center justify-center shadow-[0_4px_12px_rgba(255,255,255,0.08)] rotate-3 cursor-pointer hover:scale-105 transition-transform duration-300">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 opacity-20 rounded-xl blur-sm" />
            <svg viewBox="0 0 500 500" className="w-full h-full relative z-10 filter drop-shadow-[0_2px_4px_rgba(78,84,200,0.25)]">
              <defs>
                <linearGradient id="purpleGN" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4c5aa6" />
                  <stop offset="100%" stopColor="#6b66c5" />
                </linearGradient>
                <linearGradient id="tealGN" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#36b5b3" />
                  <stop offset="100%" stopColor="#47cfc8" />
                </linearGradient>
              </defs>
              <g transform="translate(0, 60)">
                <path
                  d="M 230,225 C 190,225 155,190 155,145 C 155,95 200,60 260,60 C 325,60 345,100 345,140 C 345,170 320,190 290,190"
                  fill="none"
                  stroke="url(#purpleGN)"
                  strokeWidth="48"
                  strokeLinecap="round"
                />
                <path
                  d="M 270,155 C 310,155 345,190 345,235 C 345,285 300,320 240,320 C 175,320 155,280 155,240 C 155,210 180,190 210,190"
                  fill="none"
                  stroke="url(#tealGN)"
                  strokeWidth="48"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <div className="text-right">
            <span className="text-xl font-black bg-gradient-to-r from-blue-400 via-blue-105 to-indigo-400 bg-clip-text text-transparent block tracking-wide">
              {lang === "ar" ? "شـــاهــد" : "SHAHED NET"}
            </span>
            <span className="text-[9px] text-slate-400 tracking-wider block font-bold leading-none mt-0.5">
              {lang === "ar" ? "للإنترنت وحلول الأمان" : "INTERNET SERVICES & SURVEILLANCE"}
            </span>
          </div>
        </div>

        {/* Mid-Navigation on Desktop */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-widest text-slate-300">
          <a href="#hero" className="hover:text-blue-400 transition">{lang === "ar" ? "الرئيسية" : "Home"}</a>
          <a href="#catalog" className="hover:text-blue-400 transition">{lang === "ar" ? "الخدمات" : "Services"}</a>
          <a href="#support" className="hover:text-blue-400 transition">{lang === "ar" ? "الدعم الفني" : "Support"}</a>
          <a href="https://shahednet.rubickservices.com/store" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition flex items-center gap-1">
            <span>{lang === "ar" ? "تصفح المتجر" : "E-Store"}</span>
            <ShoppingBag size={13} />
          </a>
        </nav>

        {/* Toolbar of controls (Lang, Admin, support button) */}
        <div className="flex items-center gap-2.5">
          
          {/* Admin panel status action */}
          {isAdminLoggedIn ? (
            <button
              onClick={onLogout}
              className="px-3.5 py-1.5 rounded-xl border border-rose-500/25 bg-rose-950/20 text-rose-300 hover:bg-rose-950/40 text-xs font-bold transition flex items-center gap-1"
              title={lang === "ar" ? "خروج المشرف" : "Admin Sign Out"}
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">{lang === "ar" ? "خروج" : "Logout"}</span>
            </button>
          ) : (
            <button
              onClick={onAdminClick}
              className="p-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition"
              title={lang === "ar" ? "لوحة التحكم" : "Control Panel"}
            >
              <Settings size={14} />
            </button>
          )}

          {/* Socials Link group */}
          <div className="hidden lg:flex items-center gap-2 border-r border-slate-800 pr-2.5 mr-1/2">
            <a href="https://www.facebook.com/shnet1/" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-950 hover:bg-blue-600 text-slate-400 hover:text-white rounded-xl border border-slate-900 transition">
              <Facebook size={13} />
            </a>
            <a href="https://www.instagram.com/netshahed" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-950 hover:bg-pink-600 text-slate-400 hover:text-white rounded-xl border border-slate-900 transition">
              <Instagram size={13} />
            </a>
          </div>

          {/* Language Switch Ribbon */}
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 text-xs font-bold border border-slate-800 transition flex items-center gap-1"
          >
            <Globe className="text-blue-400" size={13} />
            <span>{lang === "ar" ? "English" : "العربية"}</span>
          </button>

          {/* Mobile Hamburguer trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden bg-slate-900 border border-slate-850 rounded-xl text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

        </div>

      </div>

      {/* Mobile drop-down Menu drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-900 bg-slate-950/95 py-5 px-4 space-y-4 text-right">
          <ul className="space-y-3.5">
            <li>
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-slate-300 hover:text-cyan-400"
              >
                {lang === "ar" ? "الرئيسية" : "Home"}
              </a>
            </li>
            <li>
              <a
                href="#catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-slate-300 hover:text-cyan-400"
              >
                {lang === "ar" ? "باقات الخدمات" : "Broaband packages"}
              </a>
            </li>
            <li>
              <a
                href="#support"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-slate-300 hover:text-cyan-400"
              >
                {lang === "ar" ? "الدعم الفني والشكاوى" : "Technical Support"}
              </a>
            </li>
            <li>
              <a
                href="https://shahednet.rubickservices.com/store"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-cyan-400 hover:underline"
              >
                {lang === "ar" ? "المتجر الإلكتروني لتجهيز الأجهزة 🛒" : "Official Hardware Store 🛒"}
              </a>
            </li>
          </ul>

          <div className="pt-4 border-t border-slate-900 flex justify-end gap-3">
            <a href="https://www.facebook.com/shnet1/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-900 text-slate-300 border border-slate-850 hover:bg-blue-600/10 hover:text-blue-400 transition">
              <Facebook size={16} />
            </a>
            <a href="https://www.instagram.com/netshahed" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-900 text-slate-300 border border-slate-850 hover:bg-teal-600/10 hover:text-teal-400 transition">
              <Instagram size={16} />
            </a>
          </div>
        </div>
      )}

    </header>
  );
}
