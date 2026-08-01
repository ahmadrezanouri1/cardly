"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  CreditCard,
  ExternalLink,
  Copy,
  Check,
  Trash2,
  Settings,
  Users,
  LogOut,
} from "lucide-react";
import { BusinessCardData } from "@/types/card";

export default function BusinessDashboard() {
  const [activeTab, setActiveTab] = useState<"cards" | "analytics" | "settings">("cards");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [cards, setCards] = useState<BusinessCardData[]>([
    {
      id: "card_1",
      customerName: "علیرضا نعمتی",
      customerRole: "عضو ویژه (VIP)",
      businessName: "استودیو احمدرضا",
      membershipId: "CARD-99401",
      joinDate: "۱۴۰۳/۰۱/۱۰",
      expireDate: "۱۴۰۵/۰۱/۱۰",
      location: "تهران",
      status: "ACTIVE",
      themeId: "vip-dark",
    },
  ]);

  // خواندن کارت‌های جدید ذخیره‌شده از LocalStorage
  useEffect(() => {
    const savedCards = localStorage.getItem("cardly_cards");
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  const handleDeleteCard = (id: string) => {
    const updated = cards.filter((c) => c.id !== id);
    setCards(updated);
    localStorage.setItem("cardly_cards", JSON.stringify(updated));
  };

  const copyCustomerLink = (id: string) => {
    const url = `${window.location.origin}/member/${id}?mode=preview`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#030712] font-sans text-white flex flex-col md:flex-row dir-rtl" dir="rtl">
      
      {/* Sidebar - Fixed Right on Desktop, Top/Static on Mobile */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-l border-white/10 bg-slate-950/80 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-black text-black text-lg">
              C
            </div>
            <span className="font-black text-lg tracking-wider">CARDLY</span>
          </div>

          <nav className="flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 text-xs">
            <button
              onClick={() => setActiveTab("cards")}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition font-medium whitespace-nowrap ${
                activeTab === "cards" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-400 hover:text-white"
              }`}
            >
              <CreditCard size={16} /> کارت‌های من
            </button>

            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition font-medium whitespace-nowrap ${
                activeTab === "analytics" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-400 hover:text-white"
              }`}
            >
              <Users size={16} /> مشتریان و آمار
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition font-medium whitespace-nowrap ${
                activeTab === "settings" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-400 hover:text-white"
              }`}
            >
              <Settings size={16} /> تنظیمات کسب‌وکار
            </button>
          </nav>
        </div>

        <div className="hidden md:block pt-6 border-t border-white/10">
          <Link href="/" className="flex items-center gap-2 text-xs text-slate-500 hover:text-red-400 transition">
            <LogOut size={14} /> خروج از پنل
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-6">

          {activeTab === "cards" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold">کارت‌های صادرشده</h1>
                  <p className="text-xs text-slate-400 mt-1">لیست کارت‌های دیجیتال فعال شما ({cards.length})</p>
                </div>
                {/* دکمه انتقال به صفحه جدید ساخت کارت */}
                <Link
                  href="/dashboard/create"
                  className="flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-black hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20"
                >
                  <Plus size={16} /> کارت جدید
                </Link>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="border-b border-white/10 bg-white/5 text-slate-400">
                      <tr>
                        <th className="p-4">نام مشتری</th>
                        <th className="p-4">شناسه</th>
                        <th className="p-4">تاریخ انقضا</th>
                        <th className="p-4 text-left">عملیات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {cards.map((card) => (
                        <tr key={card.id} className="hover:bg-white/[0.02] transition">
                          <td className="p-4 font-bold text-white">{card.customerName}</td>
                          <td className="p-4 font-mono text-slate-400">{card.membershipId}</td>
                          <td className="p-4 text-slate-300">{card.expireDate}</td>
                          <td className="p-4 text-left">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => copyCustomerLink(card.id)}
                                className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 transition"
                                title="کپی لینک"
                              >
                                {copiedId === card.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                              </button>
                              <Link
                                href={`/member/${card.id}?mode=preview`}
                                className="p-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition"
                                title="مشاهده"
                              >
                                <ExternalLink size={14} />
                              </Link>
                              <button
                                onClick={() => handleDeleteCard(card.id)}
                                className="p-2 rounded-lg border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 text-red-400 transition"
                                title="حذف"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-4">
              <h1 className="text-xl font-bold">آمار مشتریان</h1>
              <div className="p-8 rounded-2xl border border-white/10 bg-slate-950/60 text-center text-slate-400 text-xs">
                به‌زودی: نمودار بازدیدها و میزان اسکن QR کد کارت‌ها
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-4">
              <h1 className="text-xl font-bold">تنظیمات کسب‌وکار</h1>
              <div className="p-8 rounded-2xl border border-white/10 bg-slate-950/60 text-center text-slate-400 text-xs">
                ویرایش نام کسب‌وکار، لوگو و تم‌های پیش‌فرض کارت
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}