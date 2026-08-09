"use client";

import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface PricingCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  plan: string;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  popular,
  plan,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -12,
      }}
      transition={{
        duration: 0.6,
      }}
      className={`
        relative overflow-hidden
        rounded-[2rem]
        border
        bg-white
        p-7
        shadow-[0_20px_70px_rgba(20,100,50,.08)]
        ${
          popular
            ? "border-[#66BB6A] shadow-[0_25px_80px_rgba(102,187,106,.18)]"
            : "border-[#e8f2e9]"
        }
      `}
    >
      {popular && (
        <div
          className="
            absolute right-5 top-5
            flex items-center gap-1.5
            rounded-full
            bg-[#66BB6A]
            px-3 py-1.5
            text-[10px]
            font-black
            text-white
          "
        >
          <Crown size={12} />
          محبوب‌ترین
        </div>
      )}

      <div
        className="
          flex h-14 w-14
          items-center justify-center
          rounded-2xl
          bg-[#66BB6A]/10
          text-[#2E7D32]
        "
      >
        {popular ? (
          <Crown size={25} />
        ) : (
          <Sparkles size={25} />
        )}
      </div>

      <h3 className="mt-7 text-xl font-black text-[#123018]">
        {name}
      </h3>

      <p className="mt-2 text-sm leading-7 text-gray-400">
        {description}
      </p>

      <div className="mt-7 flex items-end gap-2">
        <span className="text-4xl font-black text-[#123018]">
          {price.toLocaleString("fa-IR")}
        </span>

        <span className="mb-1 text-xs text-gray-400">
          تومان / ماه
        </span>
      </div>

      <div
        className="
          mt-5 rounded-2xl
          bg-[#66BB6A]/8
          p-4
          text-center
        "
      >
        <p className="text-sm font-black text-[#2E7D32]">
          یک ماه اول رایگان
        </p>

        <p className="mt-1 text-[10px] text-[#2E7D32]/60">
          بدون پرداخت در ماه اول تست کن
        </p>
      </div>

      <div className="mt-7 space-y-3">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-3"
          >
            <span
              className="
                flex h-5 w-5
                shrink-0
                items-center justify-center
                rounded-full
                bg-[#66BB6A]/10
                text-[#2E7D32]
              "
            >
              <Check size={12} />
            </span>

            <span className="text-xs text-gray-500">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/checkout/${plan}`}
        className="
          group mt-8
          flex w-full
          items-center
          justify-center
          gap-3
          rounded-2xl
          bg-gradient-to-l
          from-[#2E7D32]
          to-[#66BB6A]
          px-5 py-4
          text-sm
          font-black
          text-white
          shadow-[0_15px_35px_rgba(46,125,50,.2)]
          transition
          hover:shadow-[0_20px_45px_rgba(46,125,50,.3)]
        "
      >
        شروع رایگان

        <ArrowLeft
          size={17}
          className="
            transition-transform
            group-hover:-translate-x-1
          "
        />
      </Link>
    </motion.div>
  );
}