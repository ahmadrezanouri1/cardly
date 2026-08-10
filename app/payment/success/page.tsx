
"use client";

import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center">
        <div className="w-full rounded-[2rem] border border-green-100 bg-white p-8 text-center shadow-[0_25px_80px_rgba(46,125,50,.08)] sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-green-50 text-green-600">
            <CheckCircle2 size={42} />
          </div>

          <p className="mt-7 text-xs font-black tracking-[0.2em] text-green-600">
            PAYMENT SUCCESSFUL
          </p>

          <h1 className="mt-3 text-3xl font-black text-gray-900">
            پرداخت با موفقیت انجام شد 🎉
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-gray-500">
            اشتراک شما با موفقیت فعال شد.
            حالا می‌توانید از تمام امکانات Cartly استفاده کنید.
          </p>

          <div className="mt-8 rounded-2xl bg-green-50 p-5 text-right">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                وضعیت اشتراک
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                فعال
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-500">
                سرویس
              </span>

              <span className="text-sm font-black text-gray-900">
                Cartly Pro
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="group flex flex-1 items-center justify-center gap-2 rounded-2xl bg-green-600 px-5 py-4 text-sm font-black text-white shadow-lg shadow-green-100 transition hover:-translate-y-0.5 hover:bg-green-700"
            >
              ورود به داشبورد

              <ArrowLeft
                size={17}
                className="transition-transform group-hover:-translate-x-1"
              />
            </Link>

            <Link
              href="/dashboard/billing"
              className="flex flex-1 items-center justify-center rounded-2xl bg-gray-50 px-5 py-4 text-sm font-bold text-gray-700 transition hover:bg-gray-100"
            >
              مشاهده اشتراک
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

