
"use client";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CreditCard,
  Crown,
  FileText,
  Receipt,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";

import SubscriptionStatus from "@/components/billing/SubscriptionStatus";

const plans = [
  {
    name: "ماهانه",
    description: "برای شروع و استفاده انعطاف‌پذیر",
    price: "۵۰۰,۰۰۰",
    period: "تومان / ماه",
    popular: false,
  },
  {
    name: "۶ ماهه",
    description: "انتخاب اقتصادی برای استفاده طولانی‌تر",
    price: "۲,۰۰۰,۰۰۰",
    period: "تومان / ۶ ماه",
    popular: true,
    save: "۳۳٪ صرفه‌جویی",
  },
  {
    name: "سالانه",
    description: "بهترین انتخاب برای کسب‌وکارها",
    price: "۳,۰۰۰,۰۰۰",
    period: "تومان / سال",
    popular: false,
    save: "۵۰٪ صرفه‌جویی",
  },
];

const features = [
  "ساخت کارت دیجیتال نامحدود",
  "لینک اختصاصی برای هر کارت",
  "QR Code اختصاصی",
  "قالب‌های حرفه‌ای",
  "آمار و گزارش بازدید",
  "شخصی‌سازی کامل کارت‌ها",
];

export default function BillingPage() {
  return (
    <main className="min-h-screen bg-[#f7faf7]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-black tracking-[0.18em] text-green-600">
              <CreditCard size={14} />
              BILLING
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
              اشتراک و پرداخت‌ها
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              اشتراک Cartly را مدیریت کن، پلن مناسب خودت را انتخاب کن
              و پرداخت‌های قبلی را مشاهده کن.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="
              group
              inline-flex
              items-center
              gap-2
              self-start
              rounded-xl
              border border-gray-200
              bg-white
              px-4
              py-2.5
              text-xs
              font-bold
              text-gray-500
              shadow-sm
              transition
              hover:border-green-200
              hover:text-green-600
              sm:self-auto
            "
          >
            <ArrowRight
              size={15}
              className="transition group-hover:translate-x-1"
            />

            بازگشت به داشبورد
          </Link>
        </div>

        {/* =====================================================
            CURRENT SUBSCRIPTION
        ===================================================== */}

        <section className="relative mt-10 overflow-hidden rounded-[2.5rem] border border-green-100 bg-white shadow-[0_25px_80px_rgba(20,100,50,.07)]">

          {/* Background Glow */}

          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-200/30 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-32 right-10 h-72 w-72 rounded-full bg-emerald-100/40 blur-[100px]" />

          <div className="relative grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.3fr_.7fr] lg:p-10">

            {/* Status */}

            <div>
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-12 w-12
                    items-center justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-green-500
                    to-green-700
                    text-white
                    shadow-lg
                    shadow-green-100
                  "
                >
                  <Sparkles size={22} />
                </div>

                <div>
                  <p className="text-[10px] font-black tracking-[0.2em] text-green-600">
                    CURRENT PLAN
                  </p>

                  <h2 className="mt-1 text-xl font-black text-gray-950">
                    دوره آزمایشی رایگان
                  </h2>
                </div>
              </div>

              <div className="mt-8">
                <SubscriptionStatus
                  status="trial"
                  expiresAt="2026-09-10"
                />
              </div>
            </div>

            {/* Trial Info */}

            <div
              className="
                relative
                overflow-hidden
                rounded-[2rem]
                border border-green-100
                bg-gradient-to-br
                from-green-50
                to-emerald-50/40
                p-6
              "
            >
              <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-green-200/30 blur-2xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span
                    className="
                      rounded-full
                      bg-white
                      px-3
                      py-1.5
                      text-[10px]
                      font-black
                      text-green-700
                      shadow-sm
                    "
                  >
                    FREE TRIAL
                  </span>

                  <CalendarDays
                    size={20}
                    className="text-green-600"
                  />
                </div>

                <p className="mt-7 text-xs text-gray-400">
                  اعتبار دوره آزمایشی تا
                </p>

                <p className="mt-2 text-2xl font-black text-gray-950">
                  ۱۰ شهریور ۱۴۰۵
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-green-700">
                  <BadgeCheck size={16} />
                  یک ماه استفاده رایگان
                </div>

                <Link
                  href="/plan"
                  className="
                    mt-6
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-2xl
                    bg-green-600
                    px-5
                    py-3.5
                    text-xs
                    font-black
                    text-white
                    shadow-lg
                    shadow-green-100
                    transition
                    hover:-translate-y-0.5
                    hover:bg-green-700
                  "
                >
                  انتخاب پلن اشتراک

                  <ArrowLeft size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            PLANS
        ===================================================== */}

        <section className="mt-14">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[11px] font-black tracking-[0.15em] text-green-600">
              <Crown size={15} />
              PLANS
            </div>

            <h2 className="text-2xl font-black text-gray-950">
              پلن مناسب خودت را انتخاب کن
            </h2>

            <p className="text-sm text-gray-400">
              بعد از پایان دوره آزمایشی، یکی از پلن‌های زیر را انتخاب کن.
            </p>
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`
                  relative
                  overflow-hidden
                  rounded-[2rem]
                  border
                  bg-white
                  p-7
                  transition
                  hover:-translate-y-1
                  hover:shadow-[0_25px_70px_rgba(20,100,50,.08)]

                  ${
                    plan.popular
                      ? "border-green-300 shadow-[0_20px_60px_rgba(34,197,94,.10)]"
                      : "border-gray-100"
                  }
                `}
              >
                {plan.popular && (
                  <div
                    className="
                      absolute
                      left-5
                      top-5
                      rounded-full
                      bg-green-600
                      px-3
                      py-1.5
                      text-[9px]
                      font-black
                      text-white
                    "
                  >
                    محبوب‌ترین
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-2xl

                      ${
                        plan.popular
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-50 text-gray-500"
                      }
                    `}
                  >
                    <Zap size={20} />
                  </div>

                  {plan.save && (
                    <span className="rounded-full bg-green-50 px-3 py-1 text-[9px] font-bold text-green-700">
                      {plan.save}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 text-lg font-black text-gray-950">
                  پلن {plan.name}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-6 text-gray-400">
                  {plan.description}
                </p>

                <div className="mt-7">
                  <span className="text-3xl font-black text-gray-950">
                    {plan.price}
                  </span>

                  <span className="mr-2 text-xs text-gray-400">
                    {plan.period}
                  </span>
                </div>

                <div className="mt-7 space-y-3 border-t border-gray-100 pt-6">
                  {features.slice(0, 4).map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 text-xs text-gray-500"
                    >
                      <span
                        className="
                          flex
                          h-5
                          w-5
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-green-50
                          text-green-600
                        "
                      >
                        <Check size={11} />
                      </span>

                      {feature}
                    </div>
                  ))}
                </div>

                <Link
                  href="/plan"
                  className={`
                    mt-7
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-2xl
                    px-5
                    py-3.5
                    text-xs
                    font-black
                    transition

                    ${
                      plan.popular
                        ? "bg-green-600 text-white shadow-lg shadow-green-100 hover:bg-green-700"
                        : "border border-gray-200 bg-white text-gray-700 hover:border-green-200 hover:bg-green-50 hover:text-green-700"
                    }
                  `}
                >
                  انتخاب این پلن

                  <ArrowLeft size={15} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            FEATURES
        ===================================================== */}

        <section className="mt-14">
          <div className="rounded-[2.5rem] border border-gray-100 bg-white p-7 shadow-[0_20px_70px_rgba(20,100,50,.04)] sm:p-9">

            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  bg-green-50
                  text-green-600
                "
              >
                <Crown size={20} />
              </div>

              <div>
                <h2 className="font-black text-gray-950">
                  با Cartly Pro چه چیزهایی داری؟
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  امکاناتی که بعد از فعال‌سازی اشتراک در اختیارته.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-gray-100
                    bg-gray-50/70
                    px-4
                    py-4
                  "
                >
                  <span
                    className="
                      flex
                      h-7
                      w-7
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-green-100
                      text-green-600
                    "
                  >
                    <Check size={14} />
                  </span>

                  <span className="text-xs font-bold text-gray-600">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            PAYMENT HISTORY
        ===================================================== */}

        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-black tracking-[0.15em] text-green-600">
                <Receipt size={15} />
                TRANSACTIONS
              </div>

              <h2 className="mt-3 text-2xl font-black text-gray-950">
                تاریخچه پرداخت‌ها
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                فاکتورها و تراکنش‌های حساب Cartly
              </p>
            </div>
          </div>

          <div
            className="
              mt-7
              overflow-hidden
              rounded-[2.5rem]
              border
              border-gray-100
              bg-white
              shadow-[0_20px_70px_rgba(20,100,50,.04)]
            "
          >
            <div className="flex min-h-[280px] flex-col items-center justify-center px-6 py-16 text-center">
              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gray-50
                  text-gray-300
                "
              >
                <FileText size={28} />
              </div>

              <h3 className="mt-5 text-sm font-black text-gray-600">
                هنوز تراکنشی وجود ندارد
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-6 text-gray-400">
                بعد از اولین خرید اشتراک، فاکتورها و جزئیات
                تراکنش‌های شما در این قسمت نمایش داده می‌شوند.
              </p>

              <Link
                href="/plan"
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-gray-950
                  px-5
                  py-3
                  text-xs
                  font-bold
                  text-white
                  transition
                  hover:bg-green-700
                "
              >
                مشاهده پلن‌ها

                <ArrowLeft size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            FOOTER NOTE
        ===================================================== */}

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-[10px] text-gray-400">
          <BadgeCheck size={13} className="text-green-500" />
          پرداخت‌ها امن و اطلاعات اشتراک شما در Cartly مدیریت می‌شود.
        </div>
      </div>
    </main>
  );
}

