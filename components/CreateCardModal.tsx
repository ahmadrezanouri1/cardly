"use client";

import { useState } from "react";
import { X, Plus, Building2, User, CreditCard, MapPin } from "lucide-react";
import { BusinessCardData } from "@/types/card";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (card: BusinessCardData) => void;
};

export function CreateCardModal({ isOpen, onClose, onSubmit }: Props) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerRole: "عضو ویژه",
    businessName: "برند من",
    businessLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200",
    customerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300",
    location: "تهران",
    expireDate: "۱۴۰۵/۱۲/۲۹",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCard: BusinessCardData = {
      id: `card_${Date.now()}`,
      membershipId: `CARD-${Math.floor(10000 + Math.random() * 90000)}`,
      joinDate: new Date().toLocaleDateString("fa-IR"),
      status: "ACTIVE",
      themeId: "vip-dark",
      ...formData,
    };
    onSubmit(newCard);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 dir-rtl" dir="rtl">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Plus size={16} className="text-cyan-400" /> صدور کارت دیجیتال جدید
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* مشخصات کسب‌وکار */}
          <div className="space-y-2">
            <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
              <Building2 size={12} /> اطلاعات برند شما
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="نام کسب‌وکار / برند"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
                required
              />
              <input
                type="text"
                placeholder="لینک لوگو کسب‌وکار"
                value={formData.businessLogo}
                onChange={(e) => setFormData({ ...formData, businessLogo: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* مشخصات مشتری */}
          <div className="space-y-2">
            <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
              <User size={12} /> اطلاعات مشتری / کاربر
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="نام و نام خانوادگی مشتری"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
                required
              />
              <input
                type="text"
                placeholder="عنوان / سطح عضویت (مثلا: VIP)"
                value={formData.customerRole}
                onChange={(e) => setFormData({ ...formData, customerRole: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-400">تاریخ انقضا:</label>
              <input
                type="text"
                value={formData.expireDate}
                onChange={(e) => setFormData({ ...formData, expireDate: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">موقعیت / شهر:</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-400 transition"
          >
            صدور کارت
          </button>
        </form>
      </div>
    </div>
  );
}