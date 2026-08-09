"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import PricingCard from "@/components/billing/PricingCard";

const plans = [
  {
    name: "Cardly Pro",
    price: 500000,
    plan: "pro",
    description:
      "تمام امکانات موردنیاز برای ساخت و مدیریت کارت‌های دیجیتال.",
    popular: true,
    features: [
      "ساخت کارت نامحدود",
      "QR Code اختصاصی",
      "لینک اختصاصی کارت",
      "قالب‌های حرفه‌ای",
      "شخصی‌سازی کامل",
      "مدیریت کارت‌ها",
      "دسترسی به امکانات آینده",
    ],
  },
];

export default function PlanPage() {
  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        overflow-hidden
        bg-[#f8fcf8]
        text-[#123018]
      "
    >
      {/* Background */}

      <div className="pointer-events-none fixed inset-0">
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            right-[5%]
            top-[5%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#66BB6A]/10
            blur-[120px]
          "
        />

        <motion.div
          animate={{
            x: [0, -70, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-[5%]
            left-[5%]
            h-[450px]
            w-[450px]
            rounded-full
            bg-emerald-200/30
            blur-[120px]
          "
        />
      </div>

      {/* Navbar */}

      <nav
        className="
          relative z-10
          border-b border-[#dcebdd]
          bg-white/80
          backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto
            flex max-w-7xl
            items-center
            justify-between
            px-6 py-5
          "
        >
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl
                bg-gradient-to-br
                from-[#66BB6A]
                to-[#2E7D32]
                font-black
                text-white
                shadow-lg
              "
            >
              C
            </div>

            <span className="font-black tracking-[.2em]">
              CARDLY
            </span>
          </Link>

          <Link
            href="/dashboard"
            className="
              flex items-center gap-2
              text-xs
              font-bold
              text-gray-500
              transition
              hover:text-[#2E7D32]
            "
          >
            بازگشت به داشبورد

            <ArrowRight size={15} />
          </Link>
        </div>
      </nav>

      {/* Hero */}

      <section className="relative z-10 px-6 pb-10 pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="
              mx-auto
              flex w-fit
              items-center gap-2
              rounded-full
              border border-[#66BB6A]/20
              bg-[#66BB6A]/10
              px-4 py-2
              text-xs
              font-black
              text-[#2E7D32]
            "
          >
            <Sparkles size={14} />

            Cardly Premium
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15,
            }}
            className="
              mt-7
              text-4xl
              font-black
              leading-[1.3]
              sm:text-6xl
            "
          >
            کارت دیجیتالت رو
            <br />

            <span
              className="
                bg-gradient-to-l
                from-[#2E7D32]
                via-[#66BB6A]
                to-[#81C784]
                bg-clip-text
                text-transparent
              "
            >
              حرفه‌ای‌تر کن.
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.25,
            }}
            className="
              mx-auto mt-6
              max-w-2xl
              text-sm
              leading-8
              text-gray-400
            "
          >
            یک ماه کامل Cardly را رایگان امتحان کن.
            اگر راضی بودی، اشتراک خودت را ادامه بده.
          </motion.p>
        </div>
      </section>

      {/* Free trial */}

      <section className="relative z-10 px-6 py-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
            mx-auto
            flex max-w-5xl
            flex-col
            items-center
            justify-between
            gap-5
            rounded-[2rem]
            border border-[#66BB6A]/20
            bg-white
            p-6
            shadow-[0_20px_70px_rgba(20,100,50,.06)]
            md:flex-row
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-[#66BB6A]/10
                text-[#2E7D32]
              "
            >
              <Zap size={22} />
            </div>

            <div>
              <h3 className="font-black">
                یک ماه رایگان
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                بدون پرداخت اولیه از تمام امکانات استفاده کن.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck
              size={17}
              className="text-[#66BB6A]"
            />

            پرداخت امن
          </div>
        </motion.div>
      </section>

      {/* Pricing */}

      <section className="relative z-10 px-6 py-16">
        <div
          className="
            mx-auto
            grid max-w-5xl
            gap-7
            md:grid-cols-1
          "
        >
          {plans.map((plan) => (
            <PricingCard
              key={plan.plan}
              {...plan}
            />
          ))}
        </div>
      </section>

      {/* Trust */}

      <section className="relative z-10 px-6 pb-24">
        <div
          className="
            mx-auto
            flex max-w-3xl
            flex-wrap
            justify-center
            gap-x-8
            gap-y-4
            text-xs
            text-gray-400
          "
        >
          {[
            "لغو اشتراک در هر زمان",
            "اطلاعات امن",
            "بدون قرارداد",
            "پشتیبانی",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2"
            >
              <Check
                size={14}
                className="text-[#66BB6A]"
              />

              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}