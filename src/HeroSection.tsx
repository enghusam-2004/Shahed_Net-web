import React, { useState, useEffect } from "react";
import { SupportedLanguage, AdBanner } from "./types";
import ThreeDLogo from "./ThreeDLogo";
import { ExternalLink, Sparkles, PhoneCall, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

export default function HeroSection({
  lang,
  ads = [],
}: {
  lang: SupportedLanguage;
  ads: AdBanner[];
}) {
  const [activeAdIdx, setActiveAdIdx] = useState(0);

  useEffect(() => {
    if (ads.length <= 1) return;
    const scrollTimer = setInterval(() => {
      setActiveAdIdx((prev) => (prev + 1) % ads.length);
    }, 7000);
    return () => clearInterval(scrollTimer);
  }, [ads]);

  const fallbackAds: AdBanner[] = [
    {
      titleAr: "مضاعفة السرعة المجانية لأول 3 شهور!",
      titleEn: "Speed Doubling launch promotion!",
      taglineAr: "اشترك الآن بأي من باقات الإنترنت الفايبر في منطقتك واحصل على ضعف السرعة مجاناً.",
      taglineEn: "Join connection today and get double speed for the initial quarterly periods list.",
      imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop",
      buttonTextAr: "تواصل مع خدمة العملاء",
      buttonTextEn: "Chat with Sales Support",
      buttonLink: "#support",
    },
    {
      titleAr: "تجهيز وتصميم غرف المراقبة والشبكات للشركات",
      titleEn: "Corporate & Surveillance Multi-Camera systems",
      taglineAr: "نورّد ونركّب كافة حلول الشبكات البينية والألياف الضوئية وحلول خوادم أجهزة المراقبة.",
      taglineEn: "Enterprise IP configurations with high performance security firewalls.",
      imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
      buttonTextAr: "اطلب استشارة مجانية",
      buttonTextEn: "Book free Audit consultation",
      buttonLink: "https://wa.me/970566006067",
    },
  ];

  const currentAds = ads.length > 0 ? ads : fallbackAds;
  const currentAd = currentAds[activeAdIdx] || fallbackAds[0];

  const handleNextAd = () => {
    setActiveAdIdx((prev) => (prev + 1) % currentAds.length);
  };

  const handlePrevAd = () => {
    setActiveAdIdx((prev) => (prev - 1 + currentAds.length) % currentAds.length);
  };

  return (
    <section id="hero" className="relative py-12 lg:py-24 bg-slate-950 overflow-hidden text-right border-b border-slate-900/60">
      
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center justify-center">
            
            <ThreeDLogo size={310} />

            <div className="mt-8 text-center space-y-1">
              <span className="text-xs font-black tracking-widest text-slate-400 font-mono">
                SHAHED NETWORK ENTERPRISE
              </span>
              <span className="text-[10px] text-slate-500 block">
                {lang === "ar" ? "سرعة، أمان، استقرار مستمر 24/7" : "SPEED, STABILITY, SURVEILLANCE SOLUTIONS"}
              </span>
            </div>

          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-300 text-xs font-bold leading-none">
              <Sparkles className="text-blue-400" size={13} />
              <span>{lang === "ar" ? "الحقبة الأحدث في الاتصالات وحلول الحماية" : "Next-Generation Connectivity, Fiber, & Video AI"}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {lang === "ar" ? "أقصى سرعة إنترنت" : "Ultra Broadband Gigabit"} <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-indigo-400 bg-clip-text text-transparent">
                {lang === "ar" ? "بأعلى موثوقية وحماية" : "Connectivity & Video Surveillance"}
              </span> <br />
              {lang === "ar" ? "تليق بتطلعاتك" : "Aesthetic, Safe, 100% Guaranteed"}
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans text-right">
              {lang === "ar"
                ? "تقدم شبكة شاهد أسرع خطوط الفايبر الضوئي المنزلي، وحلول الاتصال البيني للمكاتب والمنشآت التجارية، مع تشييد غرف كاميرات المراقبة الحديثة المتكاملة وشاشات السيطرة لضمان بقائك آمناً ومتصلاً في ذات الوقت."
                : "Integrating high-power symmetric fiber networks and custom multi-IP camera architectures for robust digital monitoring and enterprise protection across Palestine."}
            </p>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 relative overflow-hidden group shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
              
              <div className="relative h-44 sm:h-52 w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                <img
                  src={currentAd.imageUrl}
                  alt="Feature Ad Promo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-[1.02] transition-transform duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/10" />

                {currentAds.length > 1 && (
                  <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                    <button
                      onClick={handlePrevAd}
                      className="p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      onClick={handleNextAd}
                      className="p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}

                <span className="absolute top-3 right-3 z-20 text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-md bg-blue-600 text-white uppercase">
                  {lang === "ar" ? "لوحة العروض والإعلانات" : "Active Campaign"}
                </span>

                <div className="absolute inset-x-4 bottom-4 z-10 text-right pr-2 border-r-2 border-blue-500 pointer-events-none">
                  <h4 className="text-sm sm:text-base font-black text-white line-clamp-1">
                    {lang === "ar" ? currentAd.titleAr : currentAd.titleEn}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-400 max-w-sm line-clamp-2 mt-1">
                    {lang === "ar" ? currentAd.taglineAr : currentAd.taglineEn}
                  </p>
                </div>

              </div>

              <div className="mt-4 flex flex-col sm:flex-row-reverse justify-between items-center gap-4">
                <span className="text-[10px] text-slate-500 font-mono font-bold">
                  {activeAdIdx + 1} / {currentAds.length} {lang === "ar" ? "حملة نشطة" : "Active"}
                </span>

                <a
                  href={currentAd.buttonLink}
                  className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-[0_4px_12px_rgba(37,99,235,0.25)] border border-white/5 active:scale-95"
                >
                  <span>{lang === "ar" ? currentAd.buttonTextAr : currentAd.buttonTextEn}</span>
                  <ExternalLink size={12} />
                </a>
              </div>

            </div>

            <div className="pt-4 flex flex-wrap-reverse gap-4 justify-end">
              
              <a
                href="https://shahednet.rubickservices.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/20 text-blue-400 font-bold text-xs sm:text-sm tracking-wide transition-all hover:scale-[1.01] flex items-center gap-2"
              >
                <span>{lang === "ar" ? "زيارة المتجر الإلكتروني الأساسي 🛒" : "Visit Official Hardware Store 🛒"}</span>
                <ExternalLink size={14} />
              </a>

              <a
                href="#catalog"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/10 text-white font-bold text-xs sm:text-sm shadow-xl shadow-blue-500/20 hover:scale-[1.01]"
              >
                {lang === "ar" ? "استعرض باقات الإنترنت والسرعات 🌟" : "Discover Broadband Speeds 🌟"}
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
