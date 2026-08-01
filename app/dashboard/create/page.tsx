"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, User, Calendar, MapPin, CreditCard } from "lucide-react";
import { Member } from "@/components/DigitalCard";

export default function CreateCardPage() {
  const router = useRouter();

  const [member, setMember] = useState<Member>({
    name: "علیرضا نعمتی",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=alireza",
    slug: "alireza-nemati",
    membershipId: `CARD-${Math.floor(10000 + Math.random() * 90000)}`,
    joinDate: "۱۴۰۳/۰۱/۱۰",
    expireDate: "۱۴۰۵/۰۱/۱۰",
    status: "فعال",
    location: "تهران",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCard = { ...member, id: `card_${Date.now()}` };
    
    const existingCards = JSON.parse(localStorage.getItem("cardly_cards") || "[]");
    localStorage.setItem("cardly_cards", JSON.stringify([finalCard, ...existingCards]));
    
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#030712] font-sans text-white p-4 sm:p-8 dir-rtl flex items-center justify-center" dir="rtl">
      <div className="w-full max-w-xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition text-slate-300">
              <ArrowRight size={18} />
            </Link>
            <div>
              <h1 className="text-xl font-black flex items-center gap-2">
                <CreditCard size={18} className="text-cyan-400" /> صدور کارت جدید
              </h1>
              <p className="text-xs text-slate-400">اطلاعات عضو جدید را وارد کنید</p>
            </div>
          </div>
        </div>

        {/* Form Only */}
        <form onSubmit={handleSubmit} className="bg-slate-950/60 p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">نام و نام خانوادگی</label>
              <div className="relative">
                <User size={14} className="absolute right-3 top-3.5 text-slate-500" />
                <input
                  type="text"
                  required
                  value={member.name}
                  onChange={(e) => setMember({ ...member, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pr-9 pl-3 text-white outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">شناسه عضویت</label>
              <input
                type="text"
                value={member.membershipId}
                onChange={(e) => setMember({ ...member, membershipId: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-3 text-white outline-none focus:border-cyan-400 font-mono transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">تاریخ انقضا</label>
                <div className="relative">
                  <Calendar size={14} className="absolute right-3 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={member.expireDate}
                    onChange={(e) => setMember({ ...member, expireDate: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pr-9 pl-3 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">موقعیت / شهر</label>
                <div className="relative">
                  <MapPin size={14} className="absolute right-3 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={member.location}
                    onChange={(e) => setMember({ ...member, location: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pr-9 pl-3 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">لینک تصویر آواتار (اختیاری)</label>
              <input
                type="text"
                value={member.avatar}
                onChange={(e) => setMember({ ...member, avatar: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-3 text-white outline-none focus:border-cyan-400 font-mono text-[11px] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black py-3 rounded-xl font-bold text-xs transition shadow-lg shadow-cyan-500/20"
          >
            <Check size={16} /> ثبت و صدور کارت
          </button>
        </form>

      </div>
    </div>
  );
}