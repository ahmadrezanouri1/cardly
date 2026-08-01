"use client";

import { useState } from "react";
import { Check, Sparkles, Zap, Crown } from "lucide-react";

type BillingCycle = "monthly" | "sixMonths" | "yearly";

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("yearly");

  const plans = [
    {
      id: "starter",
      name: "پلن پایه",
      description: "مناسب برای شروع و کسب‌وکارهای نوپا",
      priceMonthly: "۵۰۰,۰۰۰",
      priceSixMonths: "۲,۰۰۰,۰۰۰",
      priceYearly: "۳,۰۰۰,۰۰۰",
      badge: null,
      icon: Zap,
      features: [
        "دسترسی به تمام تم‌های آماده",
        "شخصی‌سازی رنگ و استایل کارت",
        "خروجی باکیفیت PNG",
        "اشتراک‌گذاری آسان لینک اختصاصی",
      ],
      gradient: "from-slate-900 via-slate-950 to-slate-900",
      border: "border-white/10",
      btnBg: "bg-white/10 hover:bg-white/20 text-white",
    },
    {
      id: "pro",
      name: "کارتلی VIP (حرفه‌ای)",
      description: "برای حرفه‌ای‌ها و برندهایی که خاص بودن مهمه",
      priceMonthly: "۹۰۰,۰۰۰",
      priceSixMonths: "۳,۵۰۰,۰۰۰",
      priceYearly: "۵,۵۰۰,۰۰۰",
      badge: "پیشنهاد ویژه 🔥",
      icon: Crown,
      features: [
        "تمام امکانات پلن پایه",
        "تم‌های اختصاصی (فوتبالی، بدنسازی، تولد و...)",
        "پترن‌های پیشرفته و اختصاصی پس‌زمینه",
        "پشتیبانی اختصاصی و آپدیت‌های دائمی",
        "حذف واترمارک و برندینگ کارتلی",
      ],
      gradient: "from-cyan-950/60 via-slate-950 to-blue-950/60",
      border: "border-cyan-500/50",
      btnBg: "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:opacity-90 font-black",
    },
  ];

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
          <Sparkles size={13} /> تعرفه‌های اشتراک کارتلی
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          پلن مناسب کسب‌وکار خودت رو انتخاب کن
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          با بهترین قیمت، حرفه‌ای‌ترین کارت دیجیتال و بیزینس‌کارت رو برای برندت بساز.
        </p>

        {/* Billing Cycle Switcher */}
        <div className="flex justify-center pt-4">
          <div className="inline-flex p-1 rounded-2xl bg-white/5 border border-white/10 gap-1 text-xs font-bold">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-xl transition ${
                billingCycle === "monthly"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ۱ ماهه
            </button>
            <button
              onClick={() => setBillingCycle("sixMonths")}
              className={`px-4 py-2 rounded-xl transition ${
                billingCycle === "sixMonths"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ۶ ماهه <span className="text-[9px] opacity-80">(به صرفه)</span>
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-xl transition relative ${
                billingCycle === "yearly"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ۱ ساله <span className="text-[9px] bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded-full font-black mr-1">تخفیف ویژه</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {plans.map((plan) => {
          const IconComponent = plan.icon;
          const currentPrice =
            billingCycle === "monthly"
              ? plan.priceMonthly
              : billingCycle === "sixMonths"
              ? plan.priceSixMonths
              : plan.priceYearly;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl border ${plan.border} bg-gradient-to-br ${plan.gradient} p-6 flex flex-col justify-between shadow-2xl backdrop-blur-xl transition hover:scale-[1.02]`}
            >
              {plan.badge && (
                <span className="absolute -top-3 right-6 bg-cyan-500 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full shadow-lg">
                  {plan.badge}
                </span>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center text-cyan-400 border border-white/10">
                    <IconComponent size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">{plan.name}</h3>
                    <p className="text-[10px] text-slate-400">{plan.description}</p>
                  </div>
                </div>

                <div className="py-3 border-y border-white/10 flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                    {currentPrice}
                  </span>
                  <span className="text-xs text-slate-400">تومان</span>
                  <span className="text-[10px] text-slate-500 mr-auto">
                    / {billingCycle === "monthly" ? "ماهانه" : billingCycle === "sixMonths" ? "۶ ماهه" : "سالانه"}
                  </span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                        <Check size={10} />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => alert(`خرید پلن ${plan.name} (${billingCycle})`)}
                  className={`w-full py-3 rounded-xl text-xs font-bold transition active:scale-95 shadow-lg ${plan.btnBg}`}
                >
                  انتخاب و خرید اشتراک
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}