import React, { useState } from "react";
import { PhoneCall, MessageCircle, ShieldCheck, HelpCircle, Clock } from "lucide-react";
import { SupportedLanguage } from "./types";

export default function SupportDesk({ lang }: { lang: SupportedLanguage }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const phoneNumbers = [
    { num: "0597749493", provider: "جوال", providerEn: "Jawwal" },
    { num: "0566006067", provider: "وطنية", providerEn: "Ooredoo" },
  ];

  const waLink = (phone: string) => {
    const encodedMsg = encodeURIComponent(
      "مرحباً فريق الدعم الفني لشبكة شاهد للإنترنت وحلول الأمان، أود الاستفسار واستلام مساعدة بخصوص الخدمة."
    );
    return `https://wa.me/970${phone.substring(1)}?text=${encodedMsg}`;
  };

  const dialLink = (phone: string) => `tel:${phone}`;

  const faqs = [
    {
      qAr: "كيف يمكنني فحص سرعة الإنترنت الحقيقية لدي؟",
      qEn: "How do I perform a real-time internet speed test?",
      aAr: "ننصح دائماً بفحص السرعة عبر توصيل كابل شبكة مباشر من الراوتر بجهاز الكمبيوتر وإغلاق البث الآخر، ثم التوجه إلى موقع Speedtest.net للحصول على أدق قراءة.",
      aEn: "We highly recommend using a direct Ethernet cable plugged into your router, closing background traffic, and visiting Speedtest.net for high precision.",
    },
    {
      qAr: "هل تقدم شبكة شاهد حلولاً لحماية شبكات المكاتب من الاختراق؟",
      qEn: "Does Shahed offer custom protection/firewalls for business environments?",
      aAr: "نعم وبكل تأكيد، نقوم بتوريد وتركيب أجهزة جدران نارية ذكية وفحص الأمان السلكي واللاسلكي وعزل شبكات الضيوف عن البيانات الحساسة للشركة.",
      aEn: "Absolutely. We supply and program physical enterprise firewalls, conduct security audits, and isolate guest channels from sensitive server resources.",
    },
    {
      qAr: "ماذا أفعل في حالة انقطاع الخدمة المفاجئ؟",
      qEn: "What should I do during an sudden connection loss?",
      aAr: "يرجى أولاً إعادة تشغيل جهاز الراوتر وجهاز الفايبر (ONU) بقطع الكهرباء لمدة دقيقة، في حال استمرار المشكلة تواصل فوراً مع الدعم الفني على أحد أرقامنا وسنكون معك بلحظات.",
      aEn: "First, restart both your Wi-Fi router and ONU fiber box by unplugging power for 60 seconds. If issue persists, contact our 24/7 hotline immediately.",
    },
    {
      qAr: "هل تتوفر لديكم كاميرات مراقبة تدعم المتابعة عبر الهاتف في السفر؟",
      qEn: "Do you configure surveillance cameras supporting mobile remote views?",
      aAr: "جميع الكاميرات والمسجلات الحديثة التي نقوم بتركيبها نوفر معها تطبيقاً مجانياً يدعم البث المشفر بجودة فائقة من أي مكان في العالم مجاناً.",
      aEn: "Yes, all modern IP systems we deploy come preconfigured with premium secure mobile apps for live surveillance worldwide with no hidden fees.",
    }
  ];

  return (
    <section id="support" className="relative py-24 bg-slate-950 overflow-hidden text-right border-b border-slate-900/60">
      
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-600/5 rounded-full filter blur-[105px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full">
            {lang === "ar" ? "مركز الدعم والمساعدة" : "Help Desk & Technical Support"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight leading-tight">
            {lang === "ar" ? (
              <>
                فريق الدعم الفني لشبكة شاهد{" "}
                <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-indigo-400 bg-clip-text text-transparent block mt-1">
                  دائماً في خدمتك
                </span>
              </>
            ) : (
              <>
                Shahed Dedicated Technical Crew{" "}
                <span className="bg-gradient-to-l from-blue-400 via-blue-200 to-indigo-400 bg-clip-text text-transparent block mt-1">
                  Always By Your Side
                </span>
              </>
            )}
          </h2>
          <p className="text-slate-400 font-sans text-xs sm:text-sm mt-4 max-w-xl mx-auto">
            {lang === "ar"
              ? "نحن ندرك أهمية بقائك متصلاً، لذلك نوفر دعماً فنياً نشطاً ومستمراً لخدمتك أينما كنت. اتصل بنا أو ابدأ محادثة مباشرة لحل أي مشكلة."
              : "We understand that staying connected is critical. Reach out through live chats, direct dials, or review our quick guide below."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-12 xl:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center justify-end gap-2">
              <span>{lang === "ar" ? "الأسئلة الأكثر شيوعاً" : "Frequently Asked Questions"}</span>
              <HelpCircle className="text-blue-400" size={20} />
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                const question = lang === "ar" ? faq.qAr : faq.qEn;
                const answer = lang === "ar" ? faq.aAr : faq.aEn;

                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60 transition-colors overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-right p-5 text-slate-200 hover:text-white font-bold text-sm sm:text-base focus:outline-none"
                    >
                      <span className={`transform transition-transform text-blue-400 ${isOpen ? "rotate-90" : "rotate-0"}`}>
                        ◀
                      </span>
                      <span className="flex-1 pr-3">{question}</span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pr-8 text-xs sm:text-sm text-slate-400 leading-relaxed text-right border-t border-slate-800 pt-3">
                        {answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 backdrop-blur-sm relative overflow-hidden text-right shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
              
              <div className="absolute -left-12 -bottom-12 opacity-[0.03] pointer-events-none transform -rotate-12">
                <Clock size={160} className="text-blue-500" />
              </div>

              <div className="mb-6 inline-flex p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <PhoneCall size={20} />
              </div>

              <h3 className="text-lg font-black text-white mb-2">
                {lang === "ar" ? "أرقام الدعم الفني المباشر" : "Direct Escalations & Lines"}
              </h3>
              
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                {lang === "ar"
                  ? "فريق الصيانة والدعم متواجد ومستعد لتأمين استقرار خطوطك فوراً. نسعد بتلقي مكالمتك وإرسال مهندسي الدعم متى تطلب الأمر."
                  : "Call our on-duty technicians or launch automated WhatsApp messaging templates on any network queries."}
              </p>

              <div className="space-y-4">
                {phoneNumbers.map((phone, pIdx) => {
                  const currentProvider = lang === "ar" ? phone.provider : phone.providerEn;

                  return (
                    <div
                      key={pIdx}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-850 hover:border-blue-500/30 transition-colors flex flex-col sm:flex-row-reverse items-center justify-between gap-4 shadow-sm"
                    >
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 uppercase leading-none">
                          {lang === "ar" ? "خط الطوارئ لشبكة شاهد" : "Helpline Line Setup"}
                        </span>
                        <div className="flex items-center gap-1.5 justify-end mt-1">
                          <span className="text-lg font-mono font-black text-blue-400 tracking-wider">
                            {phone.num}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 font-bold border border-slate-800">
                            {currentProvider}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 w-full sm:w-auto">
                        <a
                          href={waLink(phone.num)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 text-xs font-bold transition-all hover:scale-[1.03] active:scale-95"
                          title="WhatsApp Chat"
                        >
                          <MessageCircle size={14} />
                          <span>{lang === "ar" ? "مراسلة" : "Text"}</span>
                        </a>

                        <a
                          href={dialLink(phone.num)}
                          className="flex items-center justify-center gap-1.5 flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 text-xs font-bold transition-all hover:scale-[1.03] active:scale-95"
                        >
                          <PhoneCall size={14} />
                          <span>{lang === "ar" ? "اتصال" : "Call"}</span>
                        </a>
                      </div>

                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-row-reverse items-center gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-850 text-[10px] text-slate-400 text-right">
                <ShieldCheck size={16} className="text-emerald-400 flex-shrink-0" />
                <span>
                  {lang === "ar"
                    ? "مراقبة مستمرة لاستقرار البث وسرعة الاستجابة لاستقبال الأعطال على مدار الساعة."
                    : "Continuous server audit with immediate field repair dispatched as required."}
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
