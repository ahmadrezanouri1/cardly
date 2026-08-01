"use client";

import { useMemo, useState, useRef, Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { toPng } from "html-to-image";
import download from "downloadjs";
import { ArrowRight, Sparkles, RotateCcw, Download, Loader2, Edit3, Share2, Check, Copy } from "lucide-react";

import { DigitalCard } from "@/components/DigitalCard";
import { CardSidebar, CustomStyle } from "@/components/CardSidebar";
import { THEMES, MEMBER_DATA } from "@/components/themes";

function CardPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState<"presets" | "custom">("presets");

  const isPreviewMode = searchParams.get("mode") === "preview";

  // خوندن مقدارها از URL یا پیش‌فرض
  const [customStyle, setCustomStyle] = useState<CustomStyle>(() => {
    return {
      bgGradient: searchParams.get("bg") || "from-indigo-900 via-slate-900 to-purple-950",
      borderColor: searchParams.get("border") || "border-indigo-500/50",
      pattern: searchParams.get("pattern") || "waves",
      patternOpacity: searchParams.get("pOp") ? Number(searchParams.get("pOp")) : 0.15,
      borderRadius: searchParams.get("radius") || "rounded-[36px]",
      cardScale: searchParams.get("scale") ? Number(searchParams.get("scale")) : 1,
      useCustomColors: searchParams.get("customCols") === "true",
      customBgColor: searchParams.get("cBg") || "#0f172a",
      customTextColor: searchParams.get("cText") || "#ffffff",
    };
  });

  const currentThemeId = searchParams.get("theme") || "vip-dark";
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === currentThemeId) || THEMES[0],
    [currentThemeId]
  );

  // آپدیت کردن پارامترهای URL وقتی استایل کاستوم عوض میشه
  const handleCustomStyleChange = (newStyle: CustomStyle | ((prev: CustomStyle) => CustomStyle)) => {
    setCustomStyle((prev) => {
      const updated = typeof newStyle === "function" ? newStyle(prev) : newStyle;
      
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", "custom");
      params.set("bg", updated.bgGradient);
      params.set("border", updated.borderColor);
      params.set("pattern", updated.pattern);
      params.set("pOp", String(updated.patternOpacity));
      params.set("radius", updated.borderRadius);
      params.set("scale", String(updated.cardScale));
      params.set("customCols", String(updated.useCustomColors));
      params.set("cBg", updated.customBgColor);
      params.set("cText", updated.customTextColor);

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
      return updated;
    });
  };

  useEffect(() => {
    if (searchParams.get("tab") === "custom") {
      setActiveTab("custom");
    }
  }, [searchParams]);

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleThemeChange = (themeId: string) => {
    setActiveTab("presets");
    updateQueryParams("theme", themeId);
  };

  const togglePreviewMode = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (isPreviewMode) {
      params.delete("mode");
    } else {
      params.set("mode", "preview");
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const fullShareUrl = useMemo(() => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}${pathname}?${searchParams.toString()}`;
    }
    return `https://cardly.app/member/${MEMBER_DATA.slug}?${searchParams.toString()}`;
  }, [pathname, searchParams]);

  async function copyLink() {
    await navigator.clipboard.writeText(fullShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      download(dataUrl, `Cardly-${MEMBER_DATA.slug}.png`);
    } catch (err) {
      console.error("خطا در دانلود:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  const isHorizontal = activeTheme.type === "horizontal";

  const appliedCardBg =
    activeTab === "custom" ? `bg-gradient-to-br ${customStyle.bgGradient}` : activeTheme.cardBg;
  const appliedBorder =
    activeTab === "custom" ? customStyle.borderColor : activeTheme.borderColor;
  const appliedPattern =
    activeTab === "custom" ? customStyle.pattern : activeTheme.pattern || "none";
  const appliedRadius = activeTab === "custom" ? customStyle.borderRadius : "rounded-[36px]";

  return (
    <div className="min-h-screen bg-[#030712] font-sans text-white dir-rtl flex flex-col lg:flex-row" dir="rtl">
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-50">
        <div className="absolute -left-10 -top-10 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="absolute right-1/4 bottom-0 h-[250px] w-[250px] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      <main className={`flex-1 min-h-screen flex flex-col p-3 sm:p-5 relative z-10 ${!isPreviewMode ? "lg:mr-80" : "w-full"}`}>
        {!isPreviewMode ? (
          <div className="flex items-center justify-between w-full max-w-3xl mx-auto mb-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-cyan-400 bg-cyan-950/30 border border-cyan-500/15 px-2.5 py-0.5 rounded-full">
              <Sparkles size={12} /> ویرایش
            </span>
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/10 transition"
            >
              داشبورد <ArrowRight size={12} />
            </Link>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full max-w-md mx-auto mb-2">
            <button
              onClick={togglePreviewMode}
              className="flex items-center gap-1 text-[11px] font-medium text-slate-300 bg-white/5 border border-white/10 px-3 py-1 rounded-lg hover:bg-white/10 transition"
            >
              <Edit3 size={12} className="text-cyan-400" /> بازگشت به ویرایش
            </button>
            <button
              onClick={copyLink}
              className="flex items-center gap-1 text-[11px] font-medium text-cyan-300 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1 rounded-lg hover:bg-cyan-900/50 transition"
            >
              {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              {copied ? "کپی شد!" : "اشتراک کارت"}
            </button>
          </div>
        )}

        <div className="flex-1 flex flex-col items-center justify-center w-full my-auto py-2">
          <div className="transition-all duration-300">
            <DigitalCard
              ref={cardRef}
              member={MEMBER_DATA}
              flipped={flipped}
              onFlip={() => setFlipped(!flipped)}
              isHorizontal={isHorizontal}
              appliedRadius={appliedRadius}
              appliedBorder={appliedBorder}
              appliedCardBg={appliedCardBg}
              appliedPattern={appliedPattern}
              accentBadge={activeTheme.accentBadge}
              badgeText={activeTheme.badgeText}
              fullShareUrl={fullShareUrl}
              customStyle={customStyle}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button 
              onClick={() => setFlipped(!flipped)}
              className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg transition"
            >
              <RotateCcw size={12} /> چرخش کارت
            </button>

            {isPreviewMode && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadImage}
                  disabled={isDownloading}
                  className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 px-3 py-1 rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition"
                >
                  {isDownloading ? <Loader2 size={12} className="animate-spin" /> : <Download size={12} />}
                  {isDownloading ? "در حال دریافت..." : "دانلود PNG"}
                </button>

                <button
                  onClick={copyLink}
                  className="flex items-center gap-1 text-[11px] font-semibold text-cyan-300 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1 rounded-lg hover:bg-cyan-900/50 transition"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Share2 size={12} />}
                  {copied ? "کپی شد" : "کپی لینک"}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {!isPreviewMode && (
        <CardSidebar
          themes={THEMES}
          activeThemeId={activeTheme.id}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          customStyle={customStyle}
          setCustomStyle={handleCustomStyleChange}
          onThemeChange={handleThemeChange}
          onTogglePreview={togglePreviewMode}
          onDownload={handleDownloadImage}
          isDownloading={isDownloading}
          onCopyLink={copyLink}
          copied={copied}
          fullShareUrl={fullShareUrl}
        />
      )}
    </div>
  );
}

export default function MemberPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-500 text-xs">در حال بارگذاری...</div>}>
      <CardPageContent />
    </Suspense>
  );
}