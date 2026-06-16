import { useState, useEffect } from "react";
import { SupportedLanguage, Service, AdBanner } from "./types";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServicesGrid from "./ServicesGrid";
import SupportDesk from "./SupportDesk";
import AdminPanel from "./AdminPanel";
import { ExternalLink } from "lucide-react";
import { AnimatePresence } from "motion/react";

export default function App() {
  const [lang, setLang] = useState<SupportedLanguage>("ar");
  const [services, setServices] = useState<Service[]>([]);
  const [ads, setAds] = useState<AdBanner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Administrative session management
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("shahed_admin_logged") === "true";
  });

  // Pull active catalogs from the backend server
  const fetchCatalogs = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/db");
      const data = await res.json();

      setServices(data.services || []);
      setAds(data.ads || []);
    } catch (error) {
      console.error("Error communicating with full-stack endpoints:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalogs();
  }, []);

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem("shahed_admin_logged", "true");
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("shahed_admin_logged");
  };

  return (
    <div
      className={`min-h-screen bg-slate-950 text-slate-100 select-none overflow-x-hidden ${
        lang === "ar" ? "rtl" : "ltr"
      }`}
      style={{ fontFamily: '"Inter", "Tajawal", system-ui, sans-serif' }}
    >
      {/* 1. Brand Header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onAdminClick={() => setIsAdminOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
      />

      {/* 2. Panoramic Intro Stage */}
      <HeroSection lang={lang} ads={ads} />

      {/* Loading bar */}
      {isLoading && (
        <div className="py-12 bg-slate-900 border-y border-slate-955 flex items-center justify-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
          <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
            {lang === "ar" ? "جاري مزامنة قاعدة البيانات..." : "Syncing catalog..."}
          </span>
        </div>
      )}

      {/* 3. Products Services Grid */}
      <ServicesGrid lang={lang} services={services} />

      {/* 4. Support Desk & FAQs */}
      <SupportDesk lang={lang} />

      {/* 5. Custom Brand Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center md:text-right">
            
            {/* Meta */}
            <div className="md:col-span-5 space-y-3 flex flex-col md:items-end">
              <span className="text-lg font-black tracking-widest bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent uppercase">
                SHAHED NETWORK
              </span>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                {lang === "ar"
                  ? "شبكة شاهد للإنترنت وحلول الأمان - الشريك الموثوق لخدمات الاتصالات وحلول تكنولوجيا المعلومات الأمنية لتمكين قطاع الأفراد وقطاع الأعمال."
                  : "Trusted partner in high-performance digital distribution, local secure networks, and smart surveillance implementations."}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-4 flex flex-col items-center md:items-end space-y-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-1">
                {lang === "ar" ? "روابط سريعة" : "Quick Links"}
              </span>
              <a href="https://shahednet.rubickservices.com/store" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 text-xs transition">
                <span>{lang === "ar" ? "المتجر الإلكتروني الأساسي" : "Hardware Store Portal"}</span>
                <ExternalLink size={12} />
              </a>
              <a href="https://www.facebook.com/shnet1/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 text-xs transition">
                {lang === "ar" ? "صفحتنا عبر فيسبوك" : "Official Facebook Feed"}
              </a>
              <a href="https://www.instagram.com/netshahed" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 text-xs transition">
                {lang === "ar" ? "حساب انستغرام" : "Instagram Profile"}
              </a>
            </div>

            {/* Support Line stats */}
            <div className="md:col-span-3 flex flex-col items-center md:items-end space-y-1.5">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-1">
                {lang === "ar" ? "الدعم والصيانة 24/7" : "Support Crew"}
              </span>
              <a href="tel:0597749493" className="block text-sm font-mono text-cyan-300 hover:underline">0597749493</a>
              <a href="tel:0566006067" className="block text-sm font-mono text-cyan-300 hover:underline">0566006067</a>
            </div>

          </div>

          <hr className="border-slate-900 my-8" />

          {/* Copy-writing details conforming to strict non-slop mandates */}
          <div className="flex flex-col sm:flex-row-reverse justify-between items-center gap-4 text-xs text-slate-500">
            <span>
              &copy; {new Date().getFullYear()} SHAHED Net. {lang === "ar" ? "جميع الحقوق محفوظة لشبكة شاهد للإنترنت وحلول الأمان." : "All brand rights reserved."}
            </span>
            <div className="flex gap-4">
              <span className="text-slate-600">
                {lang === "ar" ? "تصميم ثلاثي الأبعاد تفاعلي" : "Responsive Dynamic 3D Identity"}
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Action Support Dialer (Bottom Corner) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Callout Info Bubble */}
        <div className="pointer-events-auto p-4 rounded-2xl bg-slate-950/90 border border-violet-500/20 shadow-2xl flex flex-col items-end leading-tight backdrop-blur-md">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">
            {lang === "ar" ? "مساعدة فورية؟" : "Need Quick Help?"}
          </span>
          <a href="tel:0597749493" className="text-sm font-black font-mono text-cyan-300 hover:underline mt-1 bg-gradient-to-l from-violet-400 to-cyan-300 bg-clip-text text-transparent">
            0597749493
          </a>
          <a href="tel:0566006067" className="text-xs font-bold font-mono text-slate-400 hover:underline mt-0.5">
            0566006067
          </a>
        </div>

      </div>

      {/* Admin Panel slide-over overlay modal */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel
            lang={lang}
            services={services}
            ads={ads}
            onClose={() => setIsAdminOpen(false)}
            onRefresh={fetchCatalogs}
            onLoginSuccess={handleAdminLogin}
            isLoggedIn={isAdminLoggedIn}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
