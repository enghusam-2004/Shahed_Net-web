import React, { useState } from "react";
import { Plus, Trash2, Edit3, X, Save, Lock, LogIn, AlertTriangle, Info, Image, MinusCircle } from "lucide-react";
import { Service, AdBanner, SupportedLanguage } from "./types";

interface AdminPanelProps {
  lang: SupportedLanguage;
  services: Service[];
  ads: AdBanner[];
  onClose: () => void;
  onRefresh: () => void;
  onLoginSuccess: () => void;
  isLoggedIn: boolean;
}

export default function AdminPanel({
  lang,
  services,
  ads,
  onClose,
  onRefresh,
  onLoginSuccess,
  isLoggedIn,
}: AdminPanelProps) {
  // Login fields
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Active operations parameters
  const [activeTab, setActiveTab] = useState<"services" | "ads">("services");
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [editingAd, setEditingAd] = useState<Partial<AdBanner> | null>(null);

  // Temporary list parameters
  const [tempFeatureAr, setTempFeatureAr] = useState("");
  const [tempFeatureEn, setTempFeatureEn] = useState("");

  const getAuthToken = () => "shahed_token_secure_2026";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();

      if (data.success) {
        onLoginSuccess();
      } else {
        setLoginError(lang === "ar" ? "خطأ في اسم المستخدم أو كلمة المرور الافتراضية" : "Incorrect administrator credentials.");
      }
    } catch {
      setLoginError(lang === "ar" ? "تعذر الاتصال بالخادم الرئيسي" : "Could not communicate with authentication server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Create or Update Service
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    try {
      const response = await fetch("/api/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": getAuthToken(),
        },
        body: JSON.stringify(editingService),
      });
      const data = await response.json();
      if (data.success) {
        setEditingService(null);
        onRefresh();
      }
    } catch {
      alert("Error saving service changes");
    }
  };

  // Delete Service
  const handleDeleteService = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من حذف هذه الخدمة نهائياً؟" : "Confirm permanent service removal?")) return;
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": getAuthToken(),
        },
      });
      const data = await response.json();
      if (data.success) {
        onRefresh();
      }
    } catch {
      alert("Error deleting service");
    }
  };

  const handleAddFeatureAr = () => {
    if (!tempFeatureAr.trim() || !editingService) return;
    const featuresAr = [...(editingService.featuresAr || []), tempFeatureAr.trim()];
    setEditingService({ ...editingService, featuresAr });
    setTempFeatureAr("");
  };

  const handleRemoveFeatureAr = (idx: number) => {
    if (!editingService) return;
    const featuresAr = (editingService.featuresAr || []).filter((_, i) => i !== idx);
    setEditingService({ ...editingService, featuresAr });
  };

  const handleAddFeatureEn = () => {
    if (!tempFeatureEn.trim() || !editingService) return;
    const featuresEn = [...(editingService.featuresEn || []), tempFeatureEn.trim()];
    setEditingService({ ...editingService, featuresEn });
    setTempFeatureEn("");
  };

  const handleRemoveFeatureEn = (idx: number) => {
    if (!editingService) return;
    const featuresEn = (editingService.featuresEn || []).filter((_, i) => i !== idx);
    setEditingService({ ...editingService, featuresEn });
  };

  // Create or Update Ad Banner
  const handleSaveAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAd) return;

    try {
      const response = await fetch("/api/ads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": getAuthToken(),
        },
        body: JSON.stringify(editingAd),
      });
      const data = await response.json();
      if (data.success) {
        setEditingAd(null);
        onRefresh();
      }
    } catch {
      alert("Error saving advertisement");
    }
  };

  // Delete Ad Banner
  const handleDeleteAd = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من حذف هذا الإعلان نهائياً؟" : "Confirm permanent campaign removal?")) return;
    try {
      const response = await fetch(`/api/ads/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": getAuthToken(),
        },
      });
      const data = await response.json();
      if (data.success) {
        onRefresh();
      }
    } catch {
      alert("Error deleting ad banner");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
        <div className="relative w-full max-w-md rounded-3xl border border-violet-500/20 bg-slate-900 p-6 sm:p-8 shadow-2xl text-right overflow-hidden">
          
          <button
            onClick={onClose}
            className="absolute left-4 top-4 p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
          >
            <X size={16} />
          </button>

          <div className="mb-6 flex flex-col items-center">
            <div className="p-4 rounded-full bg-violet-950/60 text-violet-400 border border-violet-500/20 mb-4 animate-pulse">
              <Lock size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">
              {lang === "ar" ? "تسجيل دخول المشرف" : "Control Panel Login"}
            </h2>
            <p className="text-xs text-slate-400 mt-1.5 text-center">
              {lang === "ar"
                ? "قم بإدخال بيانات حماية المسؤول لتعديل وإضافة الإعلانات والخدمات"
                : "Acknowledge system credentials to configure banners and active services."}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {loginError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/25 flex flex-row-reverse items-center gap-2.5 text-rose-300 text-xs">
                <AlertTriangle size={15} className="flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">
                {lang === "ar" ? "اسم المستخدم" : "Username"}
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-slate-950 text-slate-100 text-right text-sm pr-4 pl-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-400"
                placeholder="admin"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">
                {lang === "ar" ? "كلمة المرور" : "Password"}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-950 text-slate-100 text-right text-sm pr-4 pl-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-400"
                placeholder="••••••••"
              />
            </div>

            {/* Helper block displaying credentials securely */}
            <div className="p-3 bg-slate-1000 rounded-xl border border-slate-850 text-xs text-slate-400 leading-normal flex flex-row-reverse items-start gap-2.5">
              <Info size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-200 block mb-0.5">
                  {lang === "ar" ? "بيانات المشرف الافتراضية للشبكة:" : "System Credentials:"}
                </span>
                <span>
                  {lang === "ar" ? "اسم المستخدم:" : "Username:"} <b className="text-cyan-400 font-mono">admin</b> | {lang === "ar" ? "كلمة المرور:" : "Password:"} <b className="text-cyan-400 font-mono">shahednet_admin_2026</b>
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-l from-violet-650 to-cyan-555 hover:opacity-95 text-white font-bold text-sm transition-all active:scale-95 disabled:opacity-50"
            >
              <span>{isSubmitting ? (lang === "ar" ? "جاري الدخول الخادم..." : "Verifying...") : (lang === "ar" ? "دخول لوحة التحكم" : "Authorize Entry")}</span>
              <LogIn size={15} />
            </button>

          </form>

        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
      <div className="relative w-full max-w-5xl h-[90vh] rounded-3xl border border-slate-800 bg-slate-900 flex flex-col shadow-2xl text-right overflow-hidden">
        
        {/* Toolbar Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950/80 flex flex-row-reverse items-center justify-between">
          <div className="text-right">
            <h2 className="text-lg font-black text-white flex items-center justify-end gap-2">
              <span className="px-2 py-0.5 rounded-md text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-500/20 font-bold uppercase">
                {lang === "ar" ? "متصل كمسؤول" : "ADMIN ACTIVE"}
              </span>
              <span>{lang === "ar" ? "لوحة تعديل محتوى شبكة شاهد" : "Content Management Dashboard"}</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {lang === "ar" ? "قم بالإضافة والتعديل على الباقات المعروضة للعملاء على الهواء مباشرة" : "Manipulate broadband items and promotional slides instantly"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tab selector */}
        <div className="px-5 py-3 bg-slate-950/30 border-b border-slate-800/60 flex flex-row-reverse gap-4">
          <button
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === "services"
                ? "bg-violet-950/60 text-violet-300 border border-violet-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "ar" ? "باقات الإنترنت وسرعات الفايبر" : "Symmetric Internet plans"}
          </button>
          <button
            onClick={() => setActiveTab("ads")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === "ads"
                ? "bg-violet-950/60 text-violet-300 border border-violet-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "ar" ? "إعلانات البانر والعروض المتغيرة" : "Promo Banners"}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-slate-950/20">
          
          {activeTab === "services" && (
            <div className="space-y-6">
              
              <div className="flex flex-row-reverse justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
                <span className="text-xs text-slate-400">{lang === "ar" ? `إجمالي الخدمات المتوفرة: ${services.length}` : `Packages count: ${services.length}`}</span>
                <button
                  onClick={() => setEditingService({
                    titleAr: "",
                    titleEn: "",
                    descriptionAr: "",
                    descriptionEn: "",
                    category: "internet",
                    price: "100 ₪ / شهرياً",
                    featuresAr: [],
                    featuresEn: [],
                    badgeAr: "",
                    badgeEn: "",
                    speed: "",
                    icon: "Wifi"
                  })}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
                >
                  <Plus size={14} />
                  <span>{lang === "ar" ? "إضافة باقة/خدمة جديدة" : "Add Service"}</span>
                </button>
              </div>

              {/* Grid table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((srv, index) => (
                  <div
                    key={srv.id || index}
                    className="p-5 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col justify-between hover:border-slate-700/50 transition-all text-right"
                  >
                    <div>
                      <div className="flex flex-row-reverse justify-between items-center mb-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          srv.category === "internet" ? "bg-cyan-950 text-cyan-400" : "bg-violet-950 text-violet-400"
                        }`}>
                          {srv.category === "internet" ? (lang === "ar" ? "إنترنت فايبر" : "Internet") : (lang === "ar" ? "حل أمين" : "Security")}
                        </span>
                        
                        <span className="text-xs font-mono text-cyan-400 font-bold">{srv.price}</span>
                      </div>

                      <h4 className="text-base font-bold text-slate-100">{srv.titleAr}</h4>
                      <p className="text-slate-400 text-xs mt-1 line-clamp-2 leading-relaxed">{srv.descriptionAr}</p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-900 flex justify-start gap-2">
                      <button
                        onClick={() => handleDeleteService(srv.id!)}
                        className="p-2 rounded-lg bg-rose-950/20 text-rose-400 hover:bg-rose-950/40 border border-rose-500/10"
                        title={lang === "ar" ? "حذف" : "Delete"}
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        onClick={() => setEditingService(srv)}
                        className="p-2 rounded-lg bg-violet-950/20 text-violet-400 hover:bg-violet-950/40 border border-violet-500/10 flex items-center gap-1 text-xs font-bold"
                      >
                        <Edit3 size={14} />
                        <span>{lang === "ar" ? "تعديل التفاصيل" : "Edit Details"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {activeTab === "ads" && (
            <div className="space-y-6">
              
              <div className="flex flex-row-reverse justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
                <span className="text-xs text-slate-400">{lang === "ar" ? `إجمالي الإعلانات: ${ads.length}` : `Campaigns: ${ads.length}`}</span>
                <button
                  onClick={() => setEditingAd({
                    titleAr: "",
                    titleEn: "",
                    taglineAr: "",
                    taglineEn: "",
                    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop",
                    buttonTextAr: "اطلب الآن",
                    buttonTextEn: "Order Now",
                    buttonLink: "https://shahednet.rubickservices.com/store"
                  })}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
                >
                  <Plus size={14} />
                  <span>{lang === "ar" ? "إضافة إعلان جديد للمتجر" : "Add Ad"}</span>
                </button>
              </div>

              {/* Ads Cards list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ads.map((ad, index) => (
                  <div
                    key={ad.id || index}
                    className="rounded-3xl border border-slate-805 bg-slate-950 p-4 flex flex-col justify-between"
                  >
                    <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4 bg-slate-900 border border-slate-900">
                      <img src={ad.imageUrl} alt={ad.titleAr} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                      <h4 className="absolute bottom-3 right-3 text-sm font-bold text-white pr-2 border-r-2 border-cyan-400">{ad.titleAr}</h4>
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed text-right line-clamp-2 px-1 mb-4">{ad.taglineAr}</p>

                    <div className="pt-3 border-t border-slate-900 flex justify-start gap-2">
                      <button
                        onClick={() => handleDeleteAd(ad.id!)}
                        className="p-2 rounded-lg bg-rose-950/20 text-rose-400 hover:bg-rose-950/40 border border-rose-500/10"
                        title={lang === "ar" ? "حذف نهائياً" : "Delete"}
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        onClick={() => setEditingAd(ad)}
                        className="p-2 rounded-lg bg-violet-950/20 text-violet-400 hover:bg-violet-950/40 border border-violet-500/10 flex items-center gap-1 text-xs font-bold"
                      >
                        <Edit3 size={14} />
                        <span>{lang === "ar" ? "تعديل" : "Edit"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

      </div>

      {/* FORM: Create/Edit Service Modal overlay */}
      {editingService && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/95 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8 text-right overflow-y-auto max-h-[90vh]">
            
            <div className="flex flex-row-reverse justify-between items-center mb-6 pb-4 border-b border-slate-850">
              <h3 className="text-lg font-black text-white">
                {editingService.id ? (lang === "ar" ? "تعديل الباقة/الخدمة الحالية" : "Modify Service plan") : (lang === "ar" ? "إضافة باقة جديدة للموقع" : "Add Service plan")}
              </h3>
              <button
                onClick={() => setEditingService(null)}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "عنوان الباقة (بالعربية)" : "Title (AR)"}</label>
                  <input
                    type="text"
                    required
                    value={editingService.titleAr}
                    onChange={(e) => setEditingService({ ...editingService, titleAr: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="باقة الفايبر الضوئي 150 ميجا"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "عنوان الباقة (بالإنجليزي)" : "Title (EN)"}</label>
                  <input
                    type="text"
                    required
                    value={editingService.titleEn}
                    onChange={(e) => setEditingService({ ...editingService, titleEn: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="Symmetric Fiber GIG 150 Mbps"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "شرح معالم الخدمة (بالعربية)" : "Description (AR)"}</label>
                  <textarea
                    required
                    value={editingService.descriptionAr}
                    onChange={(e) => setEditingService({ ...editingService, descriptionAr: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="مزايا، عروض أو سرعات البث..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "شرح معالم الخدمة (بالإنجليزي)" : "Description (EN)"}</label>
                  <textarea
                    required
                    value={editingService.descriptionEn}
                    onChange={(e) => setEditingService({ ...editingService, descriptionEn: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="English structural terms..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "التصنيف" : "Category"}</label>
                  <select
                    value={editingService.category}
                    onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                  >
                    <option value="internet">{lang === "ar" ? "باقات فايبر / لاسلكي" : "Broadband Packages"}</option>
                    <option value="security">{lang === "ar" ? "كاميرات مراقبة وأمان" : "Surveillance Packages"}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "الدفع أو السعر" : "Pricing notation"}</label>
                  <input
                    type="text"
                    required
                    value={editingService.price}
                    onChange={(e) => setEditingService({ ...editingService, price: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="120 ₪ / شهر"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "السرعة بالأرقام (إنترنت)" : "Numeric Speed tag"}</label>
                  <input
                    type="text"
                    value={editingService.speed || ""}
                    onChange={(e) => setEditingService({ ...editingService, speed: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="150 Mbps"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "وسام جانبي مميز (عربي)" : "Highlighter Badge (AR)"}</label>
                  <input
                    type="text"
                    value={editingService.badgeAr || ""}
                    onChange={(e) => setEditingService({ ...editingService, badgeAr: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="مثال: عرض محدود"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "وسام جانبي مميز (إنجليزي)" : "Highlighter Badge (EN)"}</label>
                  <input
                    type="text"
                    value={editingService.badgeEn || ""}
                    onChange={(e) => setEditingService({ ...editingService, badgeEn: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="e.g. Best Value"
                  />
                </div>
              </div>

              {/* Arabic features tags list */}
              <div className="space-y-2 p-4 bg-slate-950/50 rounded-2xl border border-slate-850">
                <label className="block text-xs font-bold text-slate-300">{lang === "ar" ? "المميزات والخصائص البارزة (عربي)" : "Highlights list (AR)"}</label>
                <div className="flex flex-row-reverse gap-2">
                  <input
                    type="text"
                    value={tempFeatureAr}
                    onChange={(e) => setTempFeatureAr(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 text-right px-3 py-2 text-xs rounded-xl focus:outline-none"
                    placeholder="روتر تشبيك مجاني"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeatureAr}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold rounded-xl text-xs"
                  >
                    {lang === "ar" ? "إضافة ميزة" : "Add item"}
                  </button>
                </div>
                <ul className="space-y-1.5 mt-2">
                  {(editingService.featuresAr || []).map((feat, fIdx) => (
                    <li key={fIdx} className="flex flex-row-reverse justify-between items-center bg-slate-900/60 p-2 rounded-lg border border-slate-850 text-xs text-slate-300">
                      <span>{feat}</span>
                      <button type="button" onClick={() => handleRemoveFeatureAr(fIdx)} className="text-rose-450 hover:text-rose-350">
                        <MinusCircle size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* English features tags list */}
              <div className="space-y-2 p-4 bg-slate-950/50 rounded-2xl border border-slate-850">
                <label className="block text-xs font-bold text-slate-300">{lang === "ar" ? "المميزات والخصائص البارزة (إنجليزي)" : "Highlights list (EN)"}</label>
                <div className="flex flex-row-reverse gap-2">
                  <input
                    type="text"
                    value={tempFeatureEn}
                    onChange={(e) => setTempFeatureEn(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 text-right px-3 py-2 text-xs rounded-xl focus:outline-none"
                    placeholder="e.g. Free dynamic router setup"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeatureEn}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold rounded-xl text-xs"
                  >
                    {lang === "ar" ? "إضافة" : "Add"}
                  </button>
                </div>
                <ul className="space-y-1.5 mt-2">
                  {(editingService.featuresEn || []).map((feat, fIdx) => (
                    <li key={fIdx} className="flex flex-row-reverse justify-between items-center bg-slate-900/60 p-2 rounded-lg border border-slate-850 text-xs text-slate-300">
                      <span>{feat}</span>
                      <button type="button" onClick={() => handleRemoveFeatureEn(fIdx)} className="text-rose-450 hover:text-rose-350">
                        <MinusCircle size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-850 flex justify-start gap-3">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-850 text-slate-300 hover:bg-slate-800 text-xs font-bold"
                >
                  {lang === "ar" ? "إلغاء التعديل" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
                >
                  <Save size={14} />
                  <span>{lang === "ar" ? "حفظ باقة الخدمة" : "Save Plan"}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* FORM: Create/Edit Ad Banner Modal overlay */}
      {editingAd && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/95 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8 text-right overflow-y-auto max-h-[90vh]">
            
            <div className="flex flex-row-reverse justify-between items-center mb-6 pb-4 border-b border-slate-850">
              <h3 className="text-lg font-black text-white">
                {editingAd.id ? (lang === "ar" ? "تعديل إعلان البانر النشط" : "Modify Ad campaign") : (lang === "ar" ? "إضافة إعلان ترويجي جديد" : "Add Ad campaign")}
              </h3>
              <button
                onClick={() => setEditingAd(null)}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveAd} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "عنوان الحملة الإعلانية (عربي)" : "Ad Campaign Title (AR)"}</label>
                  <input
                    type="text"
                    required
                    value={editingAd.titleAr}
                    onChange={(e) => setEditingAd({ ...editingAd, titleAr: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="مثال: خصومات حصرية للمشتركين القدامى"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "عنوان الحملة الإعلانية (إنجليزي)" : "Ad Campaign Title (EN)"}</label>
                  <input
                    type="text"
                    required
                    value={editingAd.titleEn}
                    onChange={(e) => setEditingAd({ ...editingAd, titleEn: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="e.g. Fiber Loyalty Program Promos"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "وصف ومزايا الإعلان (عربي)" : "Details/Tagline (AR)"}</label>
                  <textarea
                    required
                    value={editingAd.taglineAr}
                    onChange={(e) => setEditingAd({ ...editingAd, taglineAr: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="تفاصيل تظهر على الإعلان..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "وصف ومزايا الإعلان (إنجليزي)" : "Details/Tagline (EN)"}</label>
                  <textarea
                    required
                    value={editingAd.taglineEn}
                    onChange={(e) => setEditingAd({ ...editingAd, taglineEn: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="Campaign specifications..."
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "رابط الصورة التوضيحية (Unsplash أو أي رابط)" : "Ad Banner Image URL"}</label>
                <div className="flex flex-row-reverse gap-2">
                  <input
                    type="url"
                    required
                    value={editingAd.imageUrl}
                    onChange={(e) => setEditingAd({ ...editingAd, imageUrl: e.target.value })}
                    className="flex-1 bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-400">
                    <Image size={18} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "رابط الزر (أو #support للتواصل)" : "Action Button URL"}</label>
                  <input
                    type="text"
                    required
                    value={editingAd.buttonLink}
                    onChange={(e) => setEditingAd({ ...editingAd, buttonLink: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="https://shahednet.rubickservices.com/store"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-400">{lang === "ar" ? "نص الزر (عربي)" : "Button Text (AR)"}</label>
                  <input
                    type="text"
                    required
                    value={editingAd.buttonTextAr}
                    onChange={(e) => setEditingAd({ ...editingAd, buttonTextAr: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 text-right text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none"
                    placeholder="تسوّق الأجهزة"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-850 flex justify-start gap-3">
                <button
                  type="button"
                  onClick={() => setEditingAd(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-850 text-slate-300 hover:bg-slate-800 text-xs font-bold"
                >
                  {lang === "ar" ? "إلغاء التعديل" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
                >
                  <Save size={14} />
                  <span>{lang === "ar" ? "حفظ الإعلان الترويجي" : "Save Campaign"}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
