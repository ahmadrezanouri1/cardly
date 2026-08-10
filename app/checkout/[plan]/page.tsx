"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PaymentButton from "@/components/billing/PaymentButton";

export default function CheckoutPage() {
  const params = useParams();

  const plan = params.plan as string;

  const price = 500000;

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f8fcf8]
        px-6
        py-10
      "
    >
      <div className="mx-auto max-w-5xl">
        <Link
          href="/plan"
          className="
            inline-flex
            items-center
            gap-2
            text-xs
            font-bold
            text-gray-400
            hover:text-[#2E7D32]
          "
        >
          <ArrowRight size={15} />
          برگشت به پلن‌ها
        </Link>

        <div className="mt-10 grid gap-7 lg:grid-cols-[1fr_420px]">
          {/* Summary */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="
              rounded-[2rem]
              border border-[#e2eee3]
              bg-white
              p-8
              shadow-[0_20px_70px_rgba(20,100,50,.06)]
            "
          >
            <div
              className="
                flex h-14 w-14
                items-center justify-center
                rounded-2xl
                bg-[#66BB6A]/10
                text-[#2E7D32]
              "
            >
              <Sparkles size={25} />
            </div>

            <h1 className="mt-7 text-2xl font-black">
              شروع اشتراک Cartly
            </h1>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              قبل از فعال‌سازی، اطلاعات اشتراک خودت را بررسی کن.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "یک ماه استفاده رایگان",
                "ساخت کارت نامحدود",
                "QR Code اختصاصی",
                "لینک اختصاصی",
                "قالب‌های حرفه‌ای",
                "مدیریت کارت‌ها",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <span
                    className="
                      flex h-6 w-6
                      items-center justify-center
                      rounded-full
                      bg-[#66BB6A]/10
                      text-[#2E7D32]
                    "
                  >
                    <Check size={13} />
                  </span>

                  <span className="text-sm text-gray-500">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Payment */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            className="
              h-fit
              rounded-[2rem]
              border border-[#e2eee3]
              bg-white
              p-7
              shadow-[0_20px_70px_rgba(20,100,50,.08)]
            "
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-400">
                Cartly Pro
              </span>

              <CreditCard
                size={21}
                className="text-[#66BB6A]"
              />
            </div>

            <div className="mt-7 rounded-2xl bg-[#66BB6A]/8 p-5">
              <p className="text-xs text-gray-400">
                ماه اول
              </p>

              <p className="mt-2 text-3xl font-black text-[#2E7D32]">
                رایگان
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-b border-gray-100 pb-5">
              <span className="text-xs text-gray-400">
                پس از دوره آزمایشی
              </span>

              <span className="font-black">
                {price.toLocaleString("fa-IR")} تومان
              </span>
            </div>

            <PaymentButton
              plan={plan}
            />

            <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-gray-400">
              <ShieldCheck
                size={14}
                className="text-[#66BB6A]"
              />

              پرداخت امن و رمزنگاری‌شده
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}