"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, ShieldCheck, ArrowRight, Loader2, Edit2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // مرحله ۱: ارسال شماره موبایل
  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return; // اعتبارسنجی ساده
    
    setIsLoading(true);
    // شبیه‌سازی ارسال درخواست به بک‌اند
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1200);
  };

  // مرحله ۲: تایید کد OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) return;
    
    setIsLoading(true);
    // شبیه‌سازی تایید کد و ورود
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard"); // انتقال به پنل بعد از لاگین موفق
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center p-4 font-sans dir-rtl" dir="rtl">
      {/* Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
        <div className="absolute h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo / Header */}
        <div className="text-center mb-8 space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-black text-black text-xl shadow-lg shadow-cyan-500/20">
              C
            </div>
            <span className="font-black text-2xl tracking-wider text-white">CARDLY</span>
          </Link>
          <p className="text-slate-400 text-xs">پلتفرم هوشمند صدور کارت دیجیتال</p>
        </div>

        {/* Auth Card */}
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 sm:p-8 shadow-2xl overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center space-y-2 mb-8">
                  <h1 className="text-xl font-bold text-white">ورود یا ثبت‌نام</h1>
                  <p className="text-xs text-slate-400">برای ادامه، شماره موبایل خود را وارد کنید</p>
                </div>

                <form onSubmit={handleSendCode} className="space-y-5">
                  <div className="space-y-2 relative">
                    <label className="text-[10px] font-bold text-slate-400">شماره موبایل</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                        <Smartphone size={18} />
                      </div>
                      <input
                        type="tel"
                        dir="ltr"
                        placeholder="09123456789"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pr-10 pl-4 text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition text-left tracking-widest"
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || phone.length < 10}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3.5 font-bold text-black hover:bg-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 text-sm"
                  >
                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : "دریافت کد تایید"}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center space-y-2 mb-8">
                  <div className="mx-auto w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 mb-4">
                    <ShieldCheck size={24} />
                  </div>
                  <h1 className="text-xl font-bold text-white">کد تایید را وارد کنید</h1>
                  <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
                    کد به <span className="text-cyan-400 font-mono tracking-wider">{phone}</span> ارسال شد
                    <button 
                      onClick={() => setStep(1)} 
                      className="text-slate-500 hover:text-white transition p-1"
                      title="ویرایش شماره"
                    >
                      <Edit2 size={12} />
                    </button>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400">کد ۵ رقمی</label>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={5}
                      placeholder="•••••"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-3 text-center text-2xl font-mono text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition tracking-[1em]"
                      required
                      autoFocus
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || otp.length < 5}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3.5 font-bold text-black hover:bg-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 text-sm"
                  >
                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : "ورود به حساب کاربری"}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <button className="text-[10px] text-slate-500 hover:text-white transition">
                    کد را دریافت نکردید؟ ارسال مجدد
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-white transition">
            <ArrowRight size={14} /> بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}