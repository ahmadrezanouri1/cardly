
"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Card = {
  id: string;
  user_id?: string | null;

  type?: string | null;
  theme?: string | null;
  layout?: "horizontal" | "vertical" | null;

  title?: string | null;
  description?: string | null;
  sender_name?: string | null;
  receiver_name?: string | null;
  message?: string | null;

  image?: string | null;
  background?: string | null;

  event_date?: string | null;
  event_time?: string | null;
  location?: string | null;
  phone?: string | null;

  slug?: string | null;
  qr_code?: string | null;

  created_at?: string | null;
  updated_at?: string | null;
};

const CARD_TYPES = [
  { id: "invitation", label: "دعوت‌نامه", icon: "✦" },
  { id: "postcard", label: "کارت‌پستال", icon: "▱" },
  { id: "flight", label: "بلیط پرواز", icon: "✈" },
  { id: "concert", label: "بلیط کنسرت", icon: "♫" },
  { id: "football", label: "بلیط فوتبال", icon: "⚽" },
  { id: "cinema", label: "بلیط سینما", icon: "▣" },
  { id: "membership", label: "کارت عضویت", icon: "◇" },
  { id: "theater", label: "بلیط تئاتر", icon: "◈" },
  { id: "wedding", label: "کارت عروسی", icon: "♡" },
  { id: "party", label: "کارت مهمانی", icon: "✦" },
] as const;

const THEMES = [
  {
    id: "emerald",
    name: "Emerald",
    description: "سبز زمردی",
    gradient: "linear-gradient(135deg,#34d399,#059669,#064e3b)",
  },
  {
    id: "forest",
    name: "Forest",
    description: "جنگلی",
    gradient: "linear-gradient(135deg,#86efac,#15803d,#052e16)",
  },
  {
    id: "mint",
    name: "Mint",
    description: "نعنایی",
    gradient: "linear-gradient(135deg,#99f6e4,#14b8a6,#134e4a)",
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "اقیانوسی",
    gradient: "linear-gradient(135deg,#22d3ee,#2563eb,#172554)",
  },
  {
    id: "sky",
    name: "Sky",
    description: "آسمانی",
    gradient: "linear-gradient(135deg,#7dd3fc,#0284c7,#082f49)",
  },
  {
    id: "royal",
    name: "Royal",
    description: "آبی سلطنتی",
    gradient: "linear-gradient(135deg,#818cf8,#4f46e5,#1e1b4b)",
  },
  {
    id: "purple",
    name: "Purple",
    description: "بنفش لوکس",
    gradient: "linear-gradient(135deg,#c084fc,#9333ea,#3b0764)",
  },
  {
    id: "violet",
    name: "Violet",
    description: "بنفش عمیق",
    gradient: "linear-gradient(135deg,#a78bfa,#7c3aed,#2e1065)",
  },
  {
    id: "rose",
    name: "Rose",
    description: "رز",
    gradient: "linear-gradient(135deg,#fb7185,#e11d48,#4c0519)",
  },
  {
    id: "pink",
    name: "Pink",
    description: "صورتی",
    gradient: "linear-gradient(135deg,#f9a8d4,#ec4899,#500724)",
  },
  {
    id: "red",
    name: "Red",
    description: "قرمز",
    gradient: "linear-gradient(135deg,#f87171,#dc2626,#450a0a)",
  },
  {
    id: "orange",
    name: "Orange",
    description: "نارنجی",
    gradient: "linear-gradient(135deg,#fb923c,#ea580c,#431407)",
  },
  {
    id: "sunset",
    name: "Sunset",
    description: "غروب",
    gradient: "linear-gradient(135deg,#facc15,#f97316,#7f1d1d)",
  },
  {
    id: "amber",
    name: "Amber",
    description: "کهربایی",
    gradient: "linear-gradient(135deg,#fcd34d,#d97706,#451a03)",
  },
  {
    id: "gold",
    name: "Gold",
    description: "طلایی",
    gradient: "linear-gradient(135deg,#fde68a,#ca8a04,#422006)",
  },
  {
    id: "coffee",
    name: "Coffee",
    description: "قهوه‌ای",
    gradient: "linear-gradient(135deg,#d6a77a,#78350f,#27150a)",
  },
  {
    id: "slate",
    name: "Slate",
    description: "خاکستری",
    gradient: "linear-gradient(135deg,#94a3b8,#475569,#0f172a)",
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "مشکی مینیمال",
    gradient: "linear-gradient(135deg,#64748b,#1e293b,#020617)",
  },
  {
    id: "black",
    name: "Obsidian",
    description: "مشکی لوکس",
    gradient: "linear-gradient(135deg,#52525b,#18181b,#000000)",
  },
  {
    id: "aurora",
    name: "Aurora",
    description: "شفق قطبی",
    gradient: "linear-gradient(135deg,#2dd4bf,#8b5cf6,#172554)",
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "اسطوخودوسی",
    gradient: "linear-gradient(135deg,#ddd6fe,#8b5cf6,#4c1d95)",
  },
  {
    id: "ice",
    name: "Ice",
    description: "یخی",
    gradient: "linear-gradient(135deg,#bae6fd,#38bdf8,#164e63)",
  },
  {
    id: "cherry",
    name: "Cherry",
    description: "گیلاسی",
    gradient: "linear-gradient(135deg,#fda4af,#be123c,#4c0519)",
  },
  {
    id: "berry",
    name: "Berry",
    description: "بری",
    gradient: "linear-gradient(135deg,#f0abfc,#c026d3,#4a044e)",
  },
];

const TYPE_LABELS: Record<string, string> = {
  invitation: "دعوت‌نامه",
  postcard: "کارت‌پستال",
  flight: "بلیط پرواز",
  concert: "بلیط کنسرت",
  football: "بلیط فوتبال",
  cinema: "بلیط سینما",
  membership: "کارت عضویت",
  theater: "بلیط تئاتر",
  wedding: "کارت عروسی",
  party: "کارت مهمانی",
};

async function safeJson(response: Response) {
  const text = await response.text();

  if (!text) {
    return {
      success: false,
      error: `Server returned empty response (${response.status})`,
    };
  }

  try {
    return JSON.parse(text);
  } catch {
    return {
      success: false,
      error: `Server returned invalid JSON (${response.status})`,
    };
  }
}

function Icon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${className}`}
    >
      {children}
    </div>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 3h7v7" />
      <path d="M10 14L21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4" />
      <path d="m15.4 6.5-6.8 4" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </svg>
  );
}

function QrIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14h3v3h-3z" />
      <path d="M18 18h3v3h-3z" />
      <path d="M14 21h3" />
      <path d="M21 14v3" />
    </svg>
  );
}

function LayoutHorizontalIcon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 10h10" />
      <path d="M7 13h6" />
    </svg>
  );
}

function LayoutVerticalIcon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M10 8h4" />
      <path d="M10 11h4" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 3.4-6 8-6s7.2 2 8 6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function InfoRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-3 last:border-0">
      <span className="text-xs text-gray-400">{label}</span>

      <span
        dir={mono ? "ltr" : "rtl"}
        className={`max-w-[230px] truncate text-left text-xs font-bold text-gray-700 ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function formatDate(value?: string | null) {
  if (!value) return "—";

  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function CardDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const cardId = String(params?.id || "");

  const [card, setCard] = useState<Card | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!cardId) return;

    async function loadCard() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/card?id=${encodeURIComponent(cardId)}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await safeJson(response);

        if (!response.ok || !result.success) {
          throw new Error(
            result?.error || `Failed to load card (${response.status})`
          );
        }

        const data = Array.isArray(result.data)
          ? result.data[0]
          : result.data;

        if (!data) {
          throw new Error("Card not found");
        }

        setCard(data);
      } catch (err) {
        console.error(err);

        setError(
          err instanceof Error
            ? err.message
            : "خطا در دریافت اطلاعات کارت"
        );
      } finally {
        setLoading(false);
      }
    }

    loadCard();
  }, [cardId]);

  async function updateCard(changes: Partial<Card>) {
    if (!card) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `/api/card?id=${encodeURIComponent(card.id)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(changes),
        }
      );

      const result = await safeJson(response);

      if (!response.ok || !result.success) {
        throw new Error(
          result?.error || `Update failed (${response.status})`
        );
      }

      setCard((previous) => ({
        ...previous!,
        ...(result.data || changes),
      }));

      setSuccess("تغییرات ذخیره شد.");

      window.setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "خطا در ذخیره تغییرات"
      );
    } finally {
      setSaving(false);
    }
  }

  const publicUrl = useMemo(() => {
    if (!card) return "";

    if (typeof window !== "undefined") {
      return `${window.location.origin}/card/${card.id}`;
    }

    return `/card/${card.id}`;
  }, [card]);

  async function copyPublicUrl() {
    if (!publicUrl) return;

    try {
      await navigator.clipboard.writeText(publicUrl);

      setSuccess("لینک کپی شد.");

      window.setTimeout(() => {
        setSuccess("");
      }, 1800);
    } catch {
      setError("کپی کردن لینک انجام نشد.");
    }
  }

  async function shareCard() {
    if (!publicUrl) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: card?.title || "کارت دیجیتال",
          text: "مشاهده کارت دیجیتال",
          url: publicUrl,
        });
      } else {
        await copyPublicUrl();
      }
    } catch {
      // User cancelled share.
    }
  }

  const currentTheme =
    THEMES.find((theme) => theme.id === card?.theme) || THEMES[0];

  const currentType =
    CARD_TYPES.find((type) => type.id === card?.type) ||
    CARD_TYPES.find((type) => type.id === "postcard")!;

  const isVertical = card?.layout === "vertical";

  if (loading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#f7f8f7]"
      >
        <div className="flex flex-col items-center gap-4 text-gray-400">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-emerald-600" />
          <span className="text-sm">در حال دریافت کارت...</span>
        </div>
      </main>
    );
  }

  if (!card) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#f7f8f7] p-6"
      >
        <div className="w-full max-w-md rounded-[30px] border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-xl font-black text-red-500">
            !
          </div>

          <h1 className="mt-5 text-lg font-black">
            کارت پیدا نشد
          </h1>

          <p className="mt-2 text-sm leading-7 text-gray-500">
            {error || "امکان دریافت اطلاعات کارت وجود ندارد."}
          </p>

          <button
            onClick={() => router.back()}
            className="mt-6 rounded-2xl bg-gray-900 px-6 py-3 text-sm font-bold text-white"
          >
            بازگشت
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f8f7] text-gray-900"
    >
      {/* HEADER */}

      <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard/cards")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50"
            >
              <ArrowLeftIcon />
            </button>

            <div>
              <h1 className="text-base font-black sm:text-lg">
                {card.title || "کارت دیجیتال"}
              </h1>

              <p className="mt-0.5 text-[11px] text-gray-400">
                مدیریت و تنظیمات کارت
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {success && (
              <div className="hidden items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:flex">
                <CheckIcon size={14} />
                {success}
              </div>
            )}

            <button
              onClick={shareCard}
              className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50 sm:flex"
            >
              <ShareIcon />
              اشتراک‌گذاری
            </button>

            <button
              onClick={() =>
                router.push(`/dashboard/cards/${card.id}/edit`)
              }
              className="flex items-center gap-2 rounded-xl bg-[#166534] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#14532d]"
            >
              <EditIcon />
              ویرایش اطلاعات
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-8 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button
              onClick={() => setError("")}
              className="font-black"
            >
              ×
            </button>
          </div>
        )}

        {/* TOP SUMMARY */}

        <section className="mb-6 overflow-hidden rounded-[30px] border border-gray-200 bg-white shadow-sm">
          <div className="relative h-2">
            <div
              className="absolute inset-0"
              style={{
                background: currentTheme.gradient,
              }}
            />
          </div>

          <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl text-white shadow-lg"
                style={{
                  background: currentTheme.gradient,
                }}
              >
                {currentType.icon}
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-bold text-gray-400">
                  {currentType.label}
                </p>

                <h2 className="mt-1 truncate text-xl font-black">
                  {card.title || "کارت دیجیتال"}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-500">
                    {currentTheme.name}
                  </span>

                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-500">
                    {isVertical ? "عمودی" : "افقی"}
                  </span>

                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
              </div>
            </div>

            <a
              href={publicUrl}
              target="_blank"
              rel="noreferrer"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
            >
              <ExternalIcon />
              مشاهده کارت عمومی
            </a>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px]">
          {/* MAIN */}

          <section className="min-w-0 space-y-6">
            {/* THEMES */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold text-emerald-600">
                    ظاهر کارت
                  </p>

                  <h3 className="mt-1 text-xl font-black">
                    تم رنگی
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-gray-400">
                    رنگ و حال‌وهوای کارت را انتخاب کن.
                  </p>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[10px] font-bold text-gray-500">
                  {THEMES.length} تم
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {THEMES.map((theme) => {
                  const active = card.theme === theme.id;

                  return (
                    <button
                      key={theme.id}
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        updateCard({
                          theme: theme.id,
                        })
                      }
                      className={`group relative overflow-hidden rounded-2xl border-2 p-1.5 text-right transition-all ${
                        active
                          ? "border-emerald-600 bg-emerald-50 shadow-sm"
                          : "border-gray-100 bg-white hover:border-gray-200"
                      }`}
                    >
                      <div
                        className="relative h-20 overflow-hidden rounded-xl"
                        style={{
                          background: theme.gradient,
                        }}
                      >
                        <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-white/10 blur-xl" />

                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="h-1.5 w-12 rounded-full bg-white/60" />
                          <div className="mt-2 h-1 w-8 rounded-full bg-white/30" />
                        </div>

                        {active && (
                          <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-700 shadow">
                            <CheckIcon size={13} />
                          </div>
                        )}
                      </div>

                      <div className="px-1 pb-1 pt-2">
                        <p className="text-xs font-black">
                          {theme.name}
                        </p>

                        <p className="mt-0.5 text-[10px] text-gray-400">
                          {theme.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TYPE */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <p className="text-xs font-semibold text-emerald-600">
                  نوع تجربه
                </p>

                <h3 className="mt-1 text-xl font-black">
                  نوع کارت
                </h3>

                <p className="mt-1 text-xs leading-6 text-gray-400">
                  مشخص کن کارت برای چه نوع استفاده‌ای ساخته شده است.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CARD_TYPES.map((type) => {
                  const active =
                    (card.type || "postcard") === type.id;

                  return (
                    <button
                      key={type.id}
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        updateCard({
                          type: type.id,
                        })
                      }
                      className={`relative flex items-center gap-3 rounded-2xl border px-3 py-3.5 text-right transition ${
                        active
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-gray-100 bg-white text-gray-600 hover:border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base ${
                          active
                            ? "bg-emerald-100"
                            : "bg-gray-100"
                        }`}
                      >
                        {type.icon}
                      </span>

                      <span className="text-[11px] font-black">
                        {type.label}
                      </span>

                      {active && (
                        <span className="absolute left-2 top-2 text-emerald-600">
                          <CheckIcon size={12} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LAYOUT */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <p className="text-xs font-semibold text-emerald-600">
                  نسبت کارت
                </p>

                <h3 className="mt-1 text-xl font-black">
                  جهت کارت
                </h3>

                <p className="mt-1 text-xs leading-6 text-gray-400">
                  کارت افقی یا عمودی باشد.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateCard({
                      layout: "horizontal",
                    })
                  }
                  className={`relative flex items-center justify-center gap-4 rounded-2xl border-2 py-6 transition ${
                    !isVertical
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"
                  }`}
                >
                  <LayoutHorizontalIcon />

                  <div className="text-right">
                    <p className="text-xs font-black">
                      افقی
                    </p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      Landscape
                    </p>
                  </div>

                  {!isVertical && (
                    <span className="absolute left-3 top-3 text-emerald-600">
                      <CheckIcon size={14} />
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateCard({
                      layout: "vertical",
                    })
                  }
                  className={`relative flex items-center justify-center gap-4 rounded-2xl border-2 py-6 transition ${
                    isVertical
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"
                  }`}
                >
                  <LayoutVerticalIcon />

                  <div className="text-right">
                    <p className="text-xs font-black">
                      عمودی
                    </p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      Portrait
                    </p>
                  </div>

                  {isVertical && (
                    <span className="absolute left-3 top-3 text-emerald-600">
                      <CheckIcon size={14} />
                    </span>
                  )}
                </button>
              </div>

              {saving && (
                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gray-50 py-3 text-xs text-gray-400">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-emerald-600" />
                  در حال ذخیره...
                </div>
              )}
            </div>
          </section>

          {/* SIDEBAR */}

          <aside className="space-y-5">
            {/* PUBLIC LINK */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon className="bg-emerald-50 text-emerald-700">
                  <ExternalIcon />
                </Icon>

                <div>
                  <h3 className="font-black">
                    لینک عمومی
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    لینک قابل اشتراک کارت
                  </p>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-4 break-all rounded-2xl bg-gray-50 p-3 text-[11px] leading-5 text-gray-500"
              >
                {publicUrl}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  onClick={copyPublicUrl}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-xs font-bold transition hover:bg-gray-50"
                >
                  <CopyIcon />
                  کپی لینک
                </button>

                <a
                  href={publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 py-2.5 text-xs font-bold text-white transition hover:bg-black"
                >
                  <ExternalIcon />
                  مشاهده
                </a>
              </div>
            </div>

            {/* QR */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon className="bg-gray-100 text-gray-700">
                  <QrIcon />
                </Icon>

                <div>
                  <h3 className="font-black">
                    QR Code
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    دسترسی سریع به کارت
                  </p>
                </div>
              </div>

              {card.qr_code ? (
                <div className="mt-5 flex justify-center rounded-2xl bg-gray-50 p-5">
                  <div className="rounded-2xl bg-white p-3 shadow-sm">
                    <img
                      src={card.qr_code}
                      alt="QR Code"
                      className="h-40 w-40"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl bg-gray-50 p-6 text-center">
                  <QrIcon />

                  <p className="mt-3 text-xs leading-6 text-gray-400">
                    QR Code برای این کارت ذخیره نشده است.
                  </p>
                </div>
              )}
            </div>

            {/* CARD INFORMATION */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon className="bg-blue-50 text-blue-600">
                  <CalendarIcon />
                </Icon>

                <div>
                  <h3 className="font-black">
                    اطلاعات کارت
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    مشخصات و وضعیت کارت
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <InfoRow
                  label="عنوان"
                  value={card.title || "—"}
                />

                <InfoRow
                  label="نوع"
                  value={
                    TYPE_LABELS[card.type || ""] ||
                    card.type ||
                    "—"
                  }
                />

                <InfoRow
                  label="تم"
                  value={currentTheme.name}
                />

                <InfoRow
                  label="جهت"
                  value={isVertical ? "عمودی" : "افقی"}
                />

                <InfoRow
                  label="شناسه کارت"
                  value={card.id}
                  mono
                />

                <InfoRow
                  label="Slug"
                  value={card.slug || "—"}
                  mono
                />
              </div>
            </div>

            {/* USER */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon className="bg-purple-50 text-purple-600">
                  <UserIcon />
                </Icon>

                <div>
                  <h3 className="font-black">
                    کاربر
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    مالک این کارت
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <InfoRow
                  label="شناسه کاربر"
                  value={card.user_id || "—"}
                  mono
                />

                <InfoRow
                  label="فرستنده"
                  value={card.sender_name || "—"}
                />

                <InfoRow
                  label="گیرنده"
                  value={card.receiver_name || "—"}
                />
              </div>
            </div>

            {/* DATES */}

            <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="font-black">
                تاریخچه
              </h3>

              <div className="mt-3">
                <InfoRow
                  label="تاریخ ساخت"
                  value={formatDate(card.created_at)}
                />

                <InfoRow
                  label="آخرین تغییر"
                  value={formatDate(card.updated_at)}
                />
              </div>
            </div>

            {/* EVENT INFO */}

            {(card.event_date ||
              card.event_time ||
              card.location) && (
              <div className="rounded-[30px] border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="font-black">
                  اطلاعات رویداد
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  اطلاعات ثبت‌شده برای رویداد
                </p>

                <div className="mt-3">
                  <InfoRow
                    label="تاریخ"
                    value={card.event_date || "—"}
                  />

                  <InfoRow
                    label="زمان"
                    value={card.event_time || "—"}
                  />

                  <InfoRow
                    label="مکان"
                    value={card.location || "—"}
                  />
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

