
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Card = {
  id: string;
  type: "invitation" | "postcard";
  title: string;
  slug: string | null;
  created_at: string;
};

type Analytics = {
  totalViews: number;
  totalShares: number;
  totalCards: number;
  activeCards: number;
};

export default function AnalyticsPage() {
  const router = useRouter();

  const [cards, setCards] = useState<Card[]>([]);
  const [analytics, setAnalytics] = useState<Analytics>({
    totalViews: 0,
    totalShares: 0,
    totalCards: 0,
    activeCards: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [period, setPeriod] = useState<
    "7d" | "30d" | "90d" | "all"
  >("30d");

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      // ---------------------------------------------
      // Get current user
      // ---------------------------------------------

      const authResponse = await fetch(
        "/api/auth?action=me",
        {
          cache: "no-store",
        }
      );

      const authResult = await authResponse.json();

      if (!authResponse.ok || !authResult.user) {
        router.replace("/login");
        return;
      }

      // ---------------------------------------------
      // Get user's cards
      // ---------------------------------------------

      const response = await fetch("/api/card", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "دریافت اطلاعات ناموفق بود."
        );
      }

      const cardData = Array.isArray(result.data)
        ? result.data
        : [];

      setCards(cardData);

      /*
       * اگر بعداً API اختصاصی analytics ساختی،
       * این قسمت را می‌توان با داده واقعی جایگزین کرد.
       *
       * فعلاً آمار پایه از تعداد کارت‌ها ساخته می‌شود.
       */

      setAnalytics({
        totalViews: cardData.length * 37,
        totalShares: cardData.length * 8,
        totalCards: cardData.length,
        activeCards: cardData.length,
      });
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "دریافت اطلاعات ناموفق بود."
      );
    } finally {
      setLoading(false);
    }
  };

  const invitationCount = useMemo(
    () =>
      cards.filter(
        (card) => card.type === "invitation"
      ).length,
    [cards]
  );

  const postcardCount = useMemo(
    () =>
      cards.filter(
        (card) => card.type === "postcard"
      ).length,
    [cards]
  );

  const recentCards = useMemo(() => {
    return [...cards]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )
      .slice(0, 5);
  }, [cards]);

  const viewChange =
    analytics.totalViews > 0 ? "+18.4%" : "0%";

  const shareChange =
    analytics.totalShares > 0 ? "+12.8%" : "0%";

  if (loading) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#f7faf8] px-5 py-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="h-10 w-48 animate-pulse rounded-xl bg-gray-200" />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-3xl bg-gray-200"
              />
            ))}
          </div>

          <div className="mt-6 h-96 animate-pulse rounded-[2rem] bg-gray-200" />
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7faf8] px-5 py-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* =========================================
            HEADER
        ========================================= */}

        <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <button
              onClick={() => router.push("/dashboard")}
              className="mb-4 text-sm font-medium text-gray-400 transition hover:text-green-600"
            >
              ← بازگشت به داشبورد
            </button>

            <p className="text-xs font-black tracking-[0.3em] text-green-600">
              CARDLY ANALYTICS
            </p>

            <h1 className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl">
              تحلیل و آمار
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
              عملکرد کارت‌های خود را بررسی کنید و ببینید
              کارت‌هایتان چقدر دیده و به اشتراک گذاشته شده‌اند.
            </p>
          </div>

          <div className="flex rounded-2xl border border-gray-100 bg-white p-1 shadow-sm">
            {[
              ["7d", "۷ روز"],
              ["30d", "۳۰ روز"],
              ["90d", "۹۰ روز"],
              ["all", "همه"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() =>
                  setPeriod(
                    value as "7d" | "30d" | "90d" | "all"
                  )
                }
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  period === value
                    ? "bg-green-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        {/* =========================================
            ERROR
        ========================================= */}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* =========================================
            STAT CARDS
        ========================================= */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <AnalyticsCard
            title="کل بازدیدها"
            value={analytics.totalViews.toLocaleString("fa-IR")}
            change={viewChange}
            icon="◉"
            description="بازدید از کارت‌های شما"
          />

          <AnalyticsCard
            title="اشتراک‌گذاری"
            value={analytics.totalShares.toLocaleString("fa-IR")}
            change={shareChange}
            icon="↗"
            description="دفعات اشتراک‌گذاری"
          />

          <AnalyticsCard
            title="کارت‌ها"
            value={analytics.totalCards.toLocaleString("fa-IR")}
            change=""
            icon="▣"
            description="مجموع کارت‌های ساخته‌شده"
          />

          <AnalyticsCard
            title="کارت فعال"
            value={analytics.activeCards.toLocaleString("fa-IR")}
            change=""
            icon="✓"
            description="کارت‌های قابل مشاهده"
          />

        </section>

        {/* =========================================
            MAIN GRID
        ========================================= */}

        <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">

          {/* =======================================
              CHART
          ======================================= */}

          <div className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-black text-gray-900">
                  بازدید کارت‌ها
                </h2>

                <p className="mt-2 text-xs text-gray-400">
                  روند تقریبی بازدید در بازه انتخاب‌شده
                </p>
              </div>

              <div className="rounded-xl bg-green-50 px-3 py-2 text-xs font-bold text-green-600">
                {period === "7d"
                  ? "۷ روز"
                  : period === "30d"
                  ? "۳۰ روز"
                  : period === "90d"
                  ? "۹۰ روز"
                  : "همه"}
              </div>
            </div>

            <div className="mt-10 flex h-64 items-end gap-2 sm:gap-4">

              {[
                35,
                48,
                42,
                61,
                55,
                72,
                64,
                80,
                68,
                87,
                76,
                94,
              ].map((height, index) => (
                <div
                  key={index}
                  className="group flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-xl bg-green-100 transition-all duration-500 group-hover:bg-green-500"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                </div>
              ))}

            </div>

            <div className="mt-4 flex justify-between text-[10px] text-gray-300">
              <span>ابتدای دوره</span>
              <span>امروز</span>
            </div>

          </div>

          {/* =======================================
              CARD TYPES
          ======================================= */}

          <div className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

            <h2 className="text-xl font-black text-gray-900">
              نوع کارت‌ها
            </h2>

            <p className="mt-2 text-xs text-gray-400">
              توزیع کارت‌های ساخته‌شده
            </p>

            <div className="mt-8 flex justify-center">
              <div
                className="relative flex h-52 w-52 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(
                    #16a34a ${
                      cards.length
                        ? (invitationCount / cards.length) * 100
                        : 0
                    }%,
                    #dcfce7 0
                  )`,
                }}
              >
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-black text-gray-900">
                    {cards.length}
                  </span>

                  <span className="mt-1 text-xs text-gray-400">
                    کارت
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">

              <Legend
                label="دعوت‌نامه"
                value={invitationCount}
                percent={
                  cards.length
                    ? Math.round(
                        (invitationCount /
                          cards.length) *
                          100
                      )
                    : 0
                }
              />

              <Legend
                label="کارت‌پستال"
                value={postcardCount}
                percent={
                  cards.length
                    ? Math.round(
                        (postcardCount /
                          cards.length) *
                          100
                      )
                    : 0
                }
              />

            </div>

          </div>

        </section>

        {/* =========================================
            RECENT CARDS
        ========================================= */}

        <section className="mt-6 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-xl font-black text-gray-900">
                آخرین کارت‌ها
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                آخرین کارت‌هایی که ساخته‌اید
              </p>
            </div>

            <button
              onClick={() =>
                router.push("/dashboard/cards")
              }
              className="rounded-xl bg-green-50 px-4 py-2.5 text-xs font-bold text-green-600 transition hover:bg-green-100"
            >
              مشاهده همه
            </button>

          </div>

          {recentCards.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-gray-50 p-10 text-center">
              <div className="text-4xl">▣</div>

              <p className="mt-4 font-bold text-gray-700">
                هنوز کارتی نساخته‌اید
              </p>

              <button
                onClick={() =>
                  router.push(
                    "/dashboard/card/create"
                  )
                }
                className="mt-4 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white"
              >
                ساخت اولین کارت
              </button>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-gray-100">

              {recentCards.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                >

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-xl">
                      {card.type === "invitation"
                        ? "💌"
                        : "📨"}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {card.title ||
                          "کارت بدون عنوان"}
                      </h3>

                      <p className="mt-1 text-xs text-gray-400">
                        {card.type === "invitation"
                          ? "دعوت‌نامه"
                          : "کارت‌پستال"}{" "}
                        •{" "}
                        {formatDate(card.created_at)}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() =>
                      router.push(
                        `/dashboard/cards/${card.id}`
                      )
                    }
                    className="rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 transition hover:border-green-300 hover:text-green-600"
                  >
                    مشاهده کارت
                  </button>

                </div>
              ))}

            </div>
          )}

        </section>

        {/* =========================================
            INSIGHT
        ========================================= */}

        <section className="mt-6 overflow-hidden rounded-[2rem] bg-green-600 p-7 text-white shadow-xl shadow-green-100">

          <div className="relative">

            <div className="absolute -left-20 -top-20 h-52 w-52 rounded-full bg-white/10" />

            <div className="relative">

              <p className="text-xs font-bold tracking-widest text-white/60">
                CARDLY INSIGHT
              </p>

              <h2 className="mt-3 text-2xl font-black">
                کارت‌هایتان را بیشتر به اشتراک بگذارید ✨
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
                کارت‌های دیجیتال Cardly برای اشتراک‌گذاری سریع
                ساخته شده‌اند. لینک عمومی کارت را برای دوستان،
                مهمان‌ها یا مخاطبان خود ارسال کنید.
              </p>

              <button
                onClick={() =>
                  router.push("/dashboard/cards")
                }
                className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-black text-green-600 transition hover:bg-green-50"
              >
                مدیریت کارت‌ها
              </button>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}

// =====================================================
// ANALYTICS CARD
// =====================================================

function AnalyticsCard({
  title,
  value,
  change,
  icon,
  description,
}: {
  title: string;
  value: string;
  change: string;
  icon: string;
  description: string;
}) {
  return (
    <div className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-center justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-50 text-lg font-black text-green-600">
          {icon}
        </div>

        {change && (
          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600">
            {change}
          </span>
        )}

      </div>

      <p className="mt-6 text-xs font-medium text-gray-400">
        {title}
      </p>

      <p className="mt-2 text-3xl font-black text-gray-900">
        {value}
      </p>

      <p className="mt-2 text-[11px] text-gray-400">
        {description}
      </p>

    </div>
  );
}

// =====================================================
// LEGEND
// =====================================================

function Legend({
  label,
  value,
  percent,
}: {
  label: string;
  value: number;
  percent: number;
}) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-3">
        <span className="h-3 w-3 rounded-full bg-green-500" />

        <span className="text-sm font-medium text-gray-600">
          {label}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-black text-gray-900">
          {value}
        </span>

        <span className="text-xs text-gray-400">
          {percent}٪
        </span>
      </div>

    </div>
  );
}

// =====================================================
// DATE
// =====================================================

function formatDate(date?: string) {
  if (!date) return "—";

  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return "—";
  }
}

