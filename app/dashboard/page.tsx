
"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-8">

          <p className="mb-2 text-sm font-medium text-green-600">
            خوش آمدید 👋
          </p>

          <h1
            className="
              text-2xl
              font-bold
              tracking-tight
              text-gray-900
              sm:text-3xl
            "
          >
            داشبورد شما
          </h1>

          <p
            className="
              mt-2
              text-sm
              leading-6
              text-gray-500
            "
          >
            کارت‌های دیجیتال خود را در یکجا مدیریت کنید.
          </p>

        </div>


        {/* Hero */}

        <section
          className="
            relative
            mb-8
            overflow-hidden
            rounded-[2rem]
            bg-green-600
            p-6
            text-white
            sm:p-8
          "
        >

          {/* Decorations */}

          <div
            className="
              absolute
              -left-16
              -top-16
              h-48
              w-48
              rounded-full
              bg-white/10
            "
          />

          <div
            className="
              absolute
              -bottom-20
              right-20
              h-56
              w-56
              rounded-full
              bg-white/5
            "
          />

          <div
            className="
              relative
              max-w-2xl
            "
          >

            <div
              className="
                mb-5
                inline-flex
                rounded-full
                bg-white/10
                px-3
                py-1.5
                text-xs
                backdrop-blur
              "
            >
              ✨ فضای خلاقیت شما
            </div>

            <h2
              className="
                text-2xl
                font-bold
                leading-10
                sm:text-3xl
              "
            >
              کارت‌های خاص برای
              لحظه‌های خاص بسازید.
            </h2>

            <p
              className="
                mt-3
                max-w-lg
                text-sm
                leading-7
                text-green-50
              "
            >
              دعوت‌نامه‌ها و کارت‌پستال‌های دیجیتال
              زیبا بسازید و با دوستان و عزیزانتان
              به اشتراک بگذارید.
            </p>

            <Link
              href="/dashboard/cards/create"
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-white
                px-5
                py-3
                text-sm
                font-medium
                text-green-700
                transition

                hover:bg-green-50
              "
            >
              ساخت کارت جدید
              <span>
                ←
              </span>
            </Link>

          </div>

        </section>


        {/* Quick Actions */}

        <section>

          <div className="mb-4">

            <h2 className="font-bold text-gray-900">
              شروع سریع
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              یک کارت جدید بسازید.
            </p>

          </div>


          <div
            className="
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
            "
          >

            <Link
              href="/dashboard/cards/create?type=invitation"
              className="
                group
                rounded-3xl
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
                transition-all

                hover:-translate-y-1
                hover:border-green-100
                hover:shadow-xl
              "
            >

              <div
                className="
                  mb-5
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-green-50
                  text-2xl
                "
              >
                💌
              </div>

              <h3 className="font-bold">
                ساخت دعوت‌نامه
              </h3>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-gray-500
                "
              >
                برای تولد، عروسی، مهمانی و
                رویدادهای خاص.
              </p>

              <div
                className="
                  mt-5
                  text-sm
                  font-medium
                  text-green-600
                "
              >
                شروع ساخت ←
              </div>

            </Link>


            <Link
              href="/dashboard/cards/create?type=postcard"
              className="
                group
                rounded-3xl
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
                transition-all

                hover:-translate-y-1
                hover:border-green-100
                hover:shadow-xl
              "
            >

              <div
                className="
                  mb-5
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-green-50
                  text-2xl
                "
              >
                📨
              </div>

              <h3 className="font-bold">
                ساخت کارت‌پستال
              </h3>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-gray-500
                "
              >
                یک کارت زیبا برای ارسال به
                دوستان و عزیزانتان.
              </p>

              <div
                className="
                  mt-5
                  text-sm
                  font-medium
                  text-green-600
                "
              >
                شروع ساخت ←
              </div>

            </Link>

          </div>

        </section>

      </div>

    </div>
  );
}

