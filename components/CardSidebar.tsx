"use client";

import {
  Palette,
  Wand2,
  Check,
  Layers,
  Download,
  Loader2,
  Copy,
  Share2,
  Eye,
  LayoutDashboard,
  Maximize2,
  Pipette,
} from "lucide-react";

export type ThemeConfig = {
  id: string;
  name: string;
  type: "vertical" | "horizontal";
  cardBg: string;
  borderColor: string;
  accentBadge: string;
  badgeText: string;
  pattern?: "none" | "waves" | "dots" | "grid" | "lines" | "pixels" | "radial" | "football" | "gym" | "birthday";
};


export type CustomStyle = {
  bgGradient: string;
  borderColor: string;
  pattern: "none" | "waves" | "dots" | "grid" | "lines" | "pixels" | "radial";
  patternOpacity: number;
  borderRadius: string;
  cardScale: number;
  useCustomColors: boolean;
  customBgColor: string;
  customTextColor: string;
};

type CardSidebarProps = {
  themes: ThemeConfig[];
  activeThemeId: string;
  activeTab: "presets" | "custom";
  setActiveTab: (tab: "presets" | "custom") => void;
  customStyle: CustomStyle;
  setCustomStyle: React.Dispatch<React.SetStateAction<CustomStyle>>;
  onThemeChange: (id: string) => void;
  onTogglePreview: () => void;
  onDownload: () => void;
  isDownloading: boolean;
  onCopyLink: () => void;
  copied: boolean;
  fullShareUrl: string;
};

export function CardSidebar({
  themes,
  activeThemeId,
  activeTab,
  setActiveTab,
  customStyle,
  setCustomStyle,
  onThemeChange,
  onTogglePreview,
  onDownload,
  isDownloading,
  onCopyLink,
  copied,
  fullShareUrl,
}: CardSidebarProps) {
  return (
    <aside className="w-full lg:w-80 lg:fixed lg:top-0 lg:right-0 lg:bottom-0 lg:h-screen border-t lg:border-t-0 lg:border-l border-white/10 bg-slate-950/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-5 shadow-2xl z-50 overflow-y-auto font-sans">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 text-black shadow-lg shadow-cyan-500/20">
              <LayoutDashboard size={16} />
            </div>
            <div>
              <h1 className="text-xs font-black text-white">تنظیمات استایل کارت</h1>
              <p className="text-[9px] text-slate-400">شخصی‌سازی پیشرفته و خروجی</p>
            </div>
          </div>
        </div>

        {/* Preview Button */}
        <button
          onClick={onTogglePreview}
          className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 py-2 font-bold text-cyan-300 text-xs transition active:scale-95"
        >
          <Eye size={14} /> حالت خروجی مشتری (Preview)
        </button>

        {/* Tab Switcher */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5 text-xs font-bold border border-white/5">
          <button
            onClick={() => setActiveTab("presets")}
            className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "presets"
                ? "bg-cyan-500 text-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Palette size={13} /> تم‌های آماده
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "custom"
                ? "bg-cyan-500 text-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Wand2 size={13} /> شخصی‌سازی
          </button>
        </div>

        {/* PRESETS TAB */}
        {activeTab === "presets" && (
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400">انتخاب تم پیش‌فرض:</span>
            <div className="grid grid-cols-1 gap-2 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
              {themes.map((t) => {
                const isActive = t.id === activeThemeId;
                return (
                  <button
                    key={t.id}
                    onClick={() => onThemeChange(t.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition active:scale-95 ${t.cardBg} ${t.borderColor} ${
                      isActive
                        ? "ring-2 ring-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.25)]"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-md border border-white/30 bg-white/10 flex items-center justify-center">
                        {isActive && <Check size={10} className="text-cyan-400" />}
                      </div>
                      <span>{t.name}</span>
                    </div>
                    <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-black/50 border border-white/10 text-slate-300">
                      {t.type === "horizontal" ? "افقی" : "عمودی"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CUSTOM TAB */}
        {activeTab === "custom" && (
          <div className="space-y-3 text-xs max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
            {/* Scale Slider */}
            <div className="space-y-1 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <div className="flex justify-between items-center text-[10px] text-slate-300">
                <span className="flex items-center gap-1 font-semibold">
                  <Maximize2 size={12} className="text-cyan-400" /> مقیاس کارت (Size):
                </span>
                <span className="font-mono text-cyan-400">{Math.round(customStyle.cardScale * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.2"
                step="0.05"
                value={customStyle.cardScale}
                onChange={(e) =>
                  setCustomStyle((prev) => ({ ...prev, cardScale: parseFloat(e.target.value) }))
                }
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Custom Color Toggle */}
            <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-semibold text-slate-300 flex items-center gap-1">
                  <Pipette size={12} className="text-cyan-400" /> استفاده از رنگ‌های اختصاصی
                </span>
                <input
                  type="checkbox"
                  checked={customStyle.useCustomColors}
                  onChange={(e) =>
                    setCustomStyle((prev) => ({ ...prev, useCustomColors: e.target.checked }))
                  }
                  className="accent-cyan-400 cursor-pointer h-4 w-4 rounded"
                />
              </div>

              {customStyle.useCustomColors && (
                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10">
                  <div>
                    <label className="text-[9px] text-slate-400 block mb-1">رنگ پس‌زمینه:</label>
                    <input
                      type="color"
                      value={customStyle.customBgColor}
                      onChange={(e) =>
                        setCustomStyle((prev) => ({ ...prev, customBgColor: e.target.value }))
                      }
                      className="w-full h-8 bg-transparent rounded cursor-pointer border border-white/20"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-400 block mb-1">رنگ متن‌ها:</label>
                    <input
                      type="color"
                      value={customStyle.customTextColor}
                      onChange={(e) =>
                        setCustomStyle((prev) => ({ ...prev, customTextColor: e.target.value }))
                      }
                      className="w-full h-8 bg-transparent rounded cursor-pointer border border-white/20"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Presets Gradients */}
            {!customStyle.useCustomColors && (
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-medium">پلت‌های گرادیانت:</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { name: "نیلی کیهانی", val: "from-indigo-900 via-slate-900 to-purple-950" },
                    { name: "آتشین دارک", val: "from-red-950 via-slate-950 to-orange-950" },
                    { name: "زمردین نئون", val: "from-emerald-950 via-teal-950 to-black" },
                    { name: "بنفش سایبر", val: "from-purple-950 via-fuchsia-950 to-slate-950" },
                    { name: "طلایی دارک", val: "from-amber-950 via-slate-950 to-stone-900" },
                    { name: "تاریکی محض", val: "from-gray-950 via-black to-slate-950" },
                  ].map((g) => (
                    <button
                      key={g.name}
                      onClick={() => setCustomStyle((prev) => ({ ...prev, bgGradient: g.val }))}
                      className={`p-2 rounded-xl border border-white/10 bg-gradient-to-r ${g.val} text-[10px] font-medium transition ${
                        customStyle.bgGradient === g.val ? "ring-2 ring-cyan-400 font-bold" : ""
                      }`}
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Background Pattern & Opacity */}
            <div className="space-y-2 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <label className="text-[10px] text-slate-300 font-semibold flex items-center gap-1">
                <Layers size={12} className="text-cyan-400" /> الگوی پس‌زمینه (Pattern):
              </label>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: "none", name: "ساده" },
                  { id: "waves", name: "امواج" },
                  { id: "dots", name: "نقطه‌ای" },
                  { id: "grid", name: "شبکه" },
                  { id: "lines", name: "مورب" },
                  { id: "pixels", name: "پیکسلی" },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setCustomStyle((prev) => ({ ...prev, pattern: p.id as any }))}
                    className={`p-1.5 rounded-lg border border-white/10 transition text-[9px] ${
                      customStyle.pattern === p.id
                        ? "border-cyan-400 bg-cyan-400/20 font-bold text-cyan-300"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              {customStyle.pattern !== "none" && (
                <div className="pt-2 border-t border-white/10 space-y-1">
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>شفافیت پترن:</span>
                    <span>{Math.round(customStyle.patternOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.4"
                    step="0.05"
                    value={customStyle.patternOpacity}
                    onChange={(e) =>
                      setCustomStyle((prev) => ({
                        ...prev,
                        patternOpacity: parseFloat(e.target.value),
                      }))
                    }
                    className="w-full accent-cyan-400 cursor-pointer h-1 bg-slate-800 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Corner Radius */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-medium">انحنای گوشه‌ها:</label>
              <div className="flex gap-1">
                {[
                  { name: "کم", val: "rounded-xl" },
                  { name: "متوسط", val: "rounded-2xl" },
                  { name: "زیاد", val: "rounded-[36px]" },
                  { name: "کامل", val: "rounded-[48px]" },
                ].map((r) => (
                  <button
                    key={r.name}
                    onClick={() => setCustomStyle((prev) => ({ ...prev, borderRadius: r.val }))}
                    className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold transition ${
                      customStyle.borderRadius === r.val
                        ? "border-cyan-400 bg-cyan-400/20 text-cyan-300"
                        : "border-white/10 bg-white/5"
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Border Colors */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-medium">رنگ حاشیه:</label>
              <div className="flex gap-1">
                {[
                  { name: "سیان", val: "border-cyan-500/60" },
                  { name: "صورتی", val: "border-pink-500/60" },
                  { name: "طلایی", val: "border-amber-500/60" },
                  { name: "سبز", val: "border-emerald-500/60" },
                ].map((b) => (
                  <button
                    key={b.name}
                    onClick={() => setCustomStyle((prev) => ({ ...prev, borderColor: b.val }))}
                    className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold ${b.val} ${
                      customStyle.borderColor === b.val ? "bg-white/20 ring-1 ring-cyan-400" : "bg-white/5"
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="space-y-2 border-t border-white/10 pt-3 mt-3">
        <button
          onClick={onDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 py-2.5 font-bold text-slate-950 hover:opacity-90 active:scale-95 text-xs shadow-lg shadow-emerald-500/10 transition"
        >
          {isDownloading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          {isDownloading ? "در حال دریافت..." : "دانلود خروجی کارت (PNG)"}
        </button>

        <div className="flex gap-1.5">
          <button
            onClick={onCopyLink}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-cyan-500 py-2 font-bold text-black text-xs hover:bg-cyan-400 transition"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "کپی شد" : "کپی لینک"}
          </button>
          <button
            onClick={() => {
              if (navigator.share) navigator.share({ title: "کارت کارتلی", url: fullShareUrl });
            }}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2 font-bold text-white text-xs hover:bg-white/10 transition"
          >
            <Share2 size={13} /> اشتراک
          </button>
        </div>
      </div>
    </aside>
  );
}