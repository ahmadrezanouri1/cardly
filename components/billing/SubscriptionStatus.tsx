"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Crown,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

interface Props {
  status: "trial" | "active" | "expired";
  expiresAt?: string;
}

export default function SubscriptionStatus({
  status,
  expiresAt,
}: Props) {
  const isTrial = status === "trial";
  const isActive = status === "active";

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        overflow-hidden
        rounded-[2rem]
        border border-[#dcebdd]
        bg-white
        p-7
        shadow-[0_20px_70px_rgba(20,100,50,.06)]
      "
    >
      <div className="flex items-start justify-between">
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
            {isTrial ? (
              <Sparkles size={22} />
            ) : (
              <Crown size={22} />
            )}
          </div>

          <div>
            <p className="text-xs text-gray-400">
              اشتراک Cartly
            </p>

            <h3 className="mt-1 font-black">
              {isTrial
                ? "دوره آزمایشی"
                : isActive
                ? "Cartly Pro"
                : "اشتراک منقضی شده"}
            </h3>
          </div>
        </div>

        <span
          className="
            rounded-full
            bg-[#66BB6A]/10
            px-3 py-1.5
            text-[10px]
            font-black
            text-[#2E7D32]
          "
        >
          {isTrial
            ? "TRIAL"
            : isActive
            ? "ACTIVE"
            : "EXPIRED"}
        </span>
      </div>

      {expiresAt && (
        <div
          className="
            mt-7
            flex items-center
            gap-3
            rounded-2xl
            bg-gray-50
            p-4
          "
        >
          <CalendarDays
            size={18}
            className="text-[#66BB6A]"
          />

          <div>
            <p className="text-[10px] text-gray-400">
              تاریخ پایان
            </p>

            <p className="mt-1 text-xs font-bold">
              {new Date(
                expiresAt
              ).toLocaleDateString(
                "fa-IR"
              )}
            </p>
          </div>
        </div>
      )}

      {!isActive && (
        <Link
          href="/plan"
          className="
            mt-5
            block
            rounded-2xl
            bg-[#2E7D32]
            py-3.5
            text-center
            text-xs
            font-black
            text-white
          "
        >
          فعال‌سازی اشتراک
        </Link>
      )}

      {isActive && (
        <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
          <CheckCircle2
            size={16}
            className="text-[#66BB6A]"
          />

          اشتراک شما فعال است.
        </div>
      )}
    </motion.div>
  );
}