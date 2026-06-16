import React, { useState } from "react";
import { Service, SupportedLanguage } from "./types";
import { MessageSquare, ShieldAlert, Cpu, Network, ShieldCheck, Wifi, HelpCircle } from "lucide-react";

export default function ServicesGrid({
  lang,
  services = [],
}: {
  lang: SupportedLanguage;
  services: Service[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "internet" | "security">("all");

  const categories = [
    { id: "all", ar: "الكل", en: "All Packages" },
    { id: "internet", ar: "باقات فايبر / لاسلكي", en: "Broadband Speeds" },
    { id: "security", ar: "حلول أمان وكاميرات", en: "Surveillance & Access" },
  ];

  const fallbackServices: Service[] = [
    {
      id: "srv-home-high",
      titleAr: "باقة الإنترنت المنزلي اللاسلكي الفائقة",
      titleEn: "Super High-Speed Home Internet",
      descriptionAr: "سرعات باهرة مع تغطية متكاملة وثبات تام لكافة أفراد الأسرة للتصفح ومشاهدة البث بدقة عالية.",
      descriptionEn: "Raw connection up to high parameters with comprehensive multi-user indoor Wi-Fi stability.",
      category: "internet",
      price: "50 ₪ / شهرياً",
      badgeAr: "موصى به",
      badgeEn: "Recommended",
      speed: "35 Mbps",
    },
    {
      id: "srv-fiber-gig",
      titleAr: "باقة الفايبر الضوئي المتناظر الفائق",
      titleEn: "Gigabit Symmetric Fiber Optic",
      descriptionAr: "خط فايبر ضوئي مباشر لمنزلك، سرعات تحميل ورفع متطابقة دون بطء أو تأثر بالطقس.",
      descriptionEn: "Highly resilient symmetric fiber optics for zero ping streaming and server access.",
      category: "internet",
      price: "100 ₪ / شهرياً",
      badgeAr: "سرعة مضاعفة",
      badgeEn: "Double Speed Available",
      speed: "100 Mbps",
    },
    {
      id: "srv-cctv-pack",
      titleAr: "كاميرات مراقبة وحلول أمنية ذكية",
      titleEn: "Surveillance Systems & AI Cameras",
      descriptionAr: "توريد، تركيب وبرمجة كاميرات المراقبة للشركات والمنازل مع ربط بمسجلات مشفرة وتطبيق هاتف.",
      descriptionEn: "Professional deployment with encrypted storage servers and mobile application access.",
      category: "security",
      price: "تبدأ من 250 ₪",
      badgeAr: "أمان ومراقبة",
      badgeEn: "Security Audit Included",
    },
    {
      id: "srv-vpn-corp",
      titleAr: "ربط شبكي وحلول جدران حماية للشركات",
      titleEn: "Corporate Network Integration & VPN",
      descriptionAr: "تركيب جدران حماية ذكية، حماية الأجهزة وعزل شبكات المكاتب عن بيانات الخادم الحساسة.",
      descriptionEn: "Custom-built corporate VPNs and enterprise cyber barrier protocols for secure operation.",
      category: "security",
      price: "حسب متطلبات الموقع",
      badgeAr: "عقد صيانة متطور",
      badgeEn: "SLA Guaranteed",
    }
  ];

  const currentServices = services.length > 0 ? services : fallbackServices;

  const filteredServices = currentServices.filter((srv) => {
    if (selectedCategory === "all") return true;
    return srv.category === selectedCategory;
  });

  const getWaMessage = (srv: Service) => {
    const title = lang === "ar" ? srv.titleAr : srv.titleEn;
    const msg = `مرحباً فريق شبكة شاهد للإنترنت وحلول الأمان، أود الاستفسار وطلب الخدمة التالية كالتالي:\nباقة: ${title}\nسعر الباقة: ${srv.price}`;
    return `https://wa.me/970566006067?text=${encodeURIComponent(msg)}`;
  };

  const getIcon = (cat: string) => {
    const p = { className: "text-blue-400 stroke-[2]", size: 20 };
    if (cat === "internet") return <Wifi {...p} />;
    return <ShieldCheck {...p} />;
  };

  return (
    <section id="catalog" className="py-24 bg-slate-950 relative border-b border-slate-900/60 text-right">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row-reverse lg:items-end justify-between mb-16 gap-8">
          
          <div className="max-w-2xl">
            <span className="text-xs font-black tracking-widest text-blue-400 uppercase">
              {lang === "ar" ? "باقات وحلول مميزة" : "Comprehensive Services"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
              {lang === "ar" ? "خدماتنا وباقات الإنترنت المتوازنة" : "Designed Speeds & Security Networks"}
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
              {lang === "ar"
                ? "اختر الأفضل لمنزلك أو شركتك. نوفر سرعات تبدأ من الباقات الأساسية اللاسلكية الاستباقية وحتى كابلات الألياف الضوئية المتقدمة عالية الأداء."
                : "Acoustically selected gigabit limits, home-router deployments, and military-grade firewall layers. Select bracket below."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 justify-start lg:justify-end">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 border-white/5"
                    : "bg-slate-900 text-slate-400 hover:text-white border-slate-800"
                }`}
              >
                {lang === "ar" ? cat.ar : cat.en}
              </button>
            ))}
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredServices.map((srv, idx) => {
            const badge = lang === "ar" ? srv.badgeAr : srv.badgeEn;
            const title = lang === "ar" ? srv.titleAr : srv.titleEn;
            const desc = lang === "ar" ? srv.descriptionAr : srv.descriptionEn;
            const categoryLabel = srv.category === "internet" ? (lang === "ar" ? "إنترنت" : "Internet") : (lang === "ar" ? "حل أمين" : "Security");

            return (
              <div
                key={srv.id || idx}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-5 flex flex-col justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-950/10 transition-all hover:-translate-y-1 group"
              >
                <div>
                  
                  <div className="flex flex-row-reverse justify-between items-start mb-6">
                    <span className="p-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-blue-400 group-hover:scale-110 transition-all shadow-md">
                      {getIcon(srv.category)}
                    </span>

                    {badge && (
                      <span className="text-[9px] font-black tracking-wider px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/10">
                        {badge}
                      </span>
                    )}
                  </div>

                  {srv.category === "internet" && srv.speed && (
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-mono font-bold mb-3">
                      <span>{srv.speed}</span>
                    </div>
                  )}

                  <span className="text-[10px] text-slate-500 font-bold block mb-1">
                    {categoryLabel}
                  </span>

                  <h3 className="text-base sm:text-lg font-black text-white group-hover:text-blue-300 transition-colors">
                    {title}
                  </h3>

                  <p className="text-slate-400 text-xs mt-3 leading-relaxed font-sans line-clamp-4">
                    {desc}
                  </p>

                  {srv.featuresAr && srv.featuresAr.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-850 space-y-2">
                      {(lang === "ar" ? srv.featuresAr : srv.featuresEn || []).slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex flex-row-reverse items-center gap-2 text-[10px] text-slate-300">
                          <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                <div className="mt-8 pt-4 border-t border-slate-850 flex flex-row-reverse items-center justify-between gap-4">
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 block">{lang === "ar" ? "قيمة الباقة" : "Pricing schema"}</span>
                    <span className="text-sm font-black text-blue-400 font-mono mt-0.5 block">{srv.price}</span>
                  </div>

                  <a
                    href={getWaMessage(srv)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-blue-600 hover:text-white text-slate-350 text-xs font-bold border border-slate-800 hover:border-transparent transition-all active:scale-95 shadow-md"
                  >
                    <span>{lang === "ar" ? "اطلب الخدمة" : "Rent Pack"}</span>
                    <MessageSquare size={13} />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
