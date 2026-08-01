"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  CreditCard,
  PartyPopper,
  Building2,
  Users,
  QrCode,
  ShieldCheck,
  Zap,
  ArrowRight,
  Heart,
  Calendar,
  CheckCircle2,
  LayoutDashboard,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans dir-rtl overflow-x-hidden" dir="rtl">
      {/* Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[180px]" />
        <div className="absolute left-1/3 top-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[180px]" />
        <div className="absolute -left-20 bottom-10 h-[600px] w-[600px] rounded-full bg-fuchsia-500/10 blur-[180px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-black text-black text-xl shadow-lg shadow-cyan-500/20">
              C
            </div>
            <span className="font-black text-xl tracking-wider text-white">CARDLY</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#use-cases" className="hover:text-cyan-400 transition">کاربردها</a>
            <a href="#features" className="hover:text-cyan-400 transition">ویژگی‌ها</a>
            <a href="#pricing" className="hover:text-cyan-400 transition">تعرفه‌ها</a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 text-xs font-bold transition shadow-lg shadow-cyan-500/20"
            >
              <LayoutDashboard size={15} /> ورود به پنل کسب‌وکار
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-20 pb-32 max-w-5xl mx-auto px-6 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-semibold"
        >
          <Sparkles size={14} /> نسل جدید کارت‌های دیجیتال و هوشمند
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
        >
          از <span className="text-cyan-400">کارت ویزیت</span> تا <span className="text-fuchsia-400">کارت دعوت عروسی</span>؛ همه چی رو با کارتلی بساز!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
        >
          دیگه نیازی به چاپ کاغذی و هزینه‌های اضافی نیست. برای مشتریات کارت عضویت صادر کن، برای ایونت‌ها و پارتی‌ها بلیت ۳D بساز و دعوت‌نامه‌های اختصاصیت رو با QR کد هوشمند ارسال کن.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            href="/dashboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-sm font-black text-black hover:opacity-90 transition shadow-xl shadow-cyan-500/25"
          >
            شروع ساخت اولین کارت <ArrowRight size={18} />
          </Link>
          <a
            href="#use-cases"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-4 text-sm font-bold text-white transition"
          >
            مشاهده انواع کارت‌ها
          </a>
        </motion.div>
      </section>

      {/* USE CASES SECTION */}
      <section id="use-cases" className="relative z-10 py-20 border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black">یک پلتفرم، بی‌نهایت کاربرد</h2>
            <p className="text-slate-400 text-xs sm:text-sm">کارتلی فقط یه کارت ویزیت ساده نیست؛ برای هر سناریویی آماده‌ست!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-500/50 transition group space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition">
                <Building2 size={24} />
              </div>
              <h3 className="text-lg font-bold">کارت ویزیت هوشمند</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                ارائه اطلاعات برند، شبکه‌های اجتماعی، عکس و راه‌های ارتباطی در قالب یک کارت ۳D جذاب.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-fuchsia-500/50 transition group space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 group-hover:scale-110 transition">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold">کارت عضویت (VIP)</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                مخصوص باشگاه‌ها، کافه‌ها و برندها جهت صدور اشتراک و کارت اعضای ویژه با کد اختصاصی.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-amber-500/50 transition group space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition">
                <PartyPopper size={24} />
              </div>
              <h3 className="text-lg font-bold">دعوتنامه ایونت & پارتی</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                دعوت شیک مهمانان به همایش‌ها، پارتی‌ها و دورهمی‌ها با امکان اسکن ورودی QR در درب ورود.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-pink-500/50 transition group space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 group-hover:scale-110 transition">
                <Heart size={24} />
              </div>
              <h3 className="text-lg font-bold">کارت پستال & عروسی</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                دعوتنامه‌های دیجیتال و لاکچری عروسی و جشن تولد با لوکیشن دقیق، شمارش معکوس و افکت‌های خاص.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="relative z-10 py-24 max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-3xl font-black">چرا باید از کارتلی استفاده کنی؟</h2>
          <p className="text-slate-400 text-xs sm:text-sm">امکاناتی که کارت شما رو از بقیه کاملا متمایز می‌کنه</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <QrCode className="text-cyan-400" size={28} />
            <h4 className="font-bold text-base">QR کد دینامیک و اختصاصی</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              هر کارت یک QR کد امنیتی داره که جهت احراز هویت، ورود به مراسم یا مشاهده پروفایل اسکن میشه.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <Zap className="text-amber-400" size={28} />
            <h4 className="font-bold text-base">رندر ۳D و افکت چرخشی</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              تجربه کاربری بی‌نظیر با انیمیشن‌های ژیروسکوپ و چرخش واقعی روی کارت برای لمس حس لوکس بودن.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <ShieldCheck className="text-emerald-400" size={28} />
            <h4 className="font-bold text-base">دانلود خروجی باکیفیت (PNG)</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              می‌تونی در هر لحظه خروجی تصویر باکیفیت از پشت و روی کارت بگیری یا لینک مستقیمش رو بفرستی.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border border-cyan-500/30 p-10 sm:p-16 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-cyan-500/20 rounded-full blur-2xl" />
          <h2 className="text-2xl sm:text-4xl font-black">همین حالا اولین کارت خودت رو بساز!</h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            بدون نیاز به دانش فنی، فقط در ۲ دقیقه کارت اختصاصی برند، همایش یا مهمونی خودت رو طراحی کن.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-3.5 text-xs sm:text-sm font-black transition shadow-lg shadow-cyan-500/20"
          >
            ورود به پنل و ساخت کارت <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-slate-950/80 py-8 text-center text-xs text-slate-500">
        <p>© 2026 CARDLY — تمامی حقوق برای کارتلی محفوظ است.</p>
      </footer>
    </div>
  );
}