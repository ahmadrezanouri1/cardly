
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type MenuItem = {
  title: string;
  href: string;
  icon: string;
};

const menuItems: MenuItem[] = [
  {
    title: "داشبورد",
    href: "/dashboard",
    icon: "⌂",
  },
  {
    title: "کارت‌های من",
    href: "/dashboard/cards",
    icon: "▣",
  },
  {
    title: "قالب‌ها",
    href: "/dashboard/templates",
    icon: "✦",
  },
  {
    title: "آمار و گزارش",
    href: "/dashboard/analytics",
    icon: "◔",
  },
  {
    title: "اشتراک و صورتحساب",
    href: "/dashboard/billing",
    icon: "◇",
  },
];

const bottomItems: MenuItem[] = [
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: "⚙",
  },
  {
    title: "پروفایل",
    href: "/dashboard/profile",
    icon: "◯",
  },
];

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const isMenuActive = (item: MenuItem) => {
    return (
      pathname === item.href ||
      (item.href !== "/dashboard" &&
        pathname.startsWith(item.href))
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">

      {/* =====================================================
          DESKTOP SIDEBAR
      ===================================================== */}

      <aside
        className="
          fixed
          right-0
          top-0
          z-40
          hidden
          h-screen
          w-72
          border-l
          border-gray-100
          bg-white
          lg:flex
          lg:flex-col
        "
      >
        {/* Logo */}

        <div className="px-6 pb-6 pt-7">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-2xl
                bg-green-600
                text-lg
                font-bold
                text-white
                shadow-lg
                shadow-green-100
              "
            >
              C
            </div>

            <div>
              <div className="text-lg font-bold text-gray-900">
                Cardly
              </div>

              <div className="text-xs text-gray-400">
                کارت‌های دیجیتال
              </div>
            </div>
          </Link>
        </div>

        {/* Create Button */}

        <div className="mb-6 px-5">
          <Link
            href="/dashboard/cards/create"
            className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-green-600
              px-4
              py-3.5
              text-sm
              font-medium
              text-white
              shadow-lg
              shadow-green-100
              transition
              hover:-translate-y-0.5
              hover:bg-green-700
            "
          >
            <span className="text-lg">
              +
            </span>

            ساخت کارت جدید
          </Link>
        </div>

        {/* Main Menu */}

        <div className="px-4">
          <p
            className="
              mb-3
              px-3
              text-xs
              font-medium
              text-gray-400
            "
          >
            منوی اصلی
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = isMenuActive(item);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-medium
                    transition

                    ${
                      isActive
                        ? "bg-green-50 text-green-700"
                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                    }
                  `}
                >
                  <span
                    className={`
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-lg
                      text-base

                      ${
                        isActive
                          ? "bg-green-100"
                          : "bg-gray-50"
                      }
                    `}
                  >
                    {item.icon}
                  </span>

                  <span className="flex-1">
                    {item.title}
                  </span>

                  {/* Billing Badge */}

                  {item.href === "/dashboard/billing" && (
                    <span
                      className="
                        rounded-full
                        bg-green-100
                        px-2
                        py-0.5
                        text-[9px]
                        font-bold
                        text-green-700
                      "
                    >
                      PRO
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Menu */}

        <div className="mt-auto px-4 pb-5">
          <div className="mb-4 h-px bg-gray-100" />

          <nav className="space-y-1">
            {bottomItems.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-medium
                    transition

                    ${
                      isActive
                        ? "bg-green-50 text-green-700"
                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                    }
                  `}
                >
                  <span
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-lg
                      bg-gray-50
                    "
                  >
                    {item.icon}
                  </span>

                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* User */}

          <div
            className="
              mt-5
              rounded-2xl
              bg-gray-50
              p-3
            "
          >
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-3"
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-green-600
                  text-sm
                  font-bold
                  text-white
                "
              >
                A
              </div>

              <div className="min-w-0">
                <p
                  className="
                    truncate
                    text-sm
                    font-medium
                    text-gray-900
                  "
                >
                  حساب کاربری
                </p>

                <p
                  className="
                    truncate
                    text-xs
                    text-gray-400
                  "
                >
                  مشاهده پروفایل
                </p>
              </div>
            </Link>
          </div>
        </div>
      </aside>

      {/* =====================================================
          MOBILE HEADER
      ===================================================== */}

      <header
        className="
          sticky
          top-0
          z-30
          flex
          h-16
          items-center
          justify-between
          border-b
          border-gray-100
          bg-white/90
          px-4
          backdrop-blur
          lg:hidden
        "
      >
        <Link
          href="/dashboard"
          className="flex items-center gap-2"
        >
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              bg-green-600
              text-sm
              font-bold
              text-white
            "
          >
            C
          </div>

          <span className="font-bold">
            Cardly
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Billing */}

          <Link
            href="/dashboard/billing"
            className={`
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              transition

              ${
                pathname.startsWith("/dashboard/billing")
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-50 text-gray-500"
              }
            `}
          >
            ◇
          </Link>

          {/* Create */}

          <Link
            href="/dashboard/cards/create"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-green-600
              text-xl
              text-white
            "
          >
            +
          </Link>
        </div>
      </header>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
        className="
          min-h-screen
          pb-20
          lg:mr-72
          lg:pb-0
        "
      >
        {children}
      </main>

      {/* =====================================================
          MOBILE BOTTOM NAV
      ===================================================== */}

      <nav
        className="
          fixed
          bottom-0
          left-0
          right-0
          z-40
          flex
          items-center
          justify-around
          border-t
          border-gray-100
          bg-white/95
          px-1
          py-2
          backdrop-blur
          lg:hidden
        "
      >
        {[
          ...menuItems.slice(0, 3),
          menuItems[4],
          bottomItems[1],
        ].map((item) => {
          const isActive = isMenuActive(item);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex
                min-w-[62px]
                flex-col
                items-center
                gap-1
                rounded-xl
                px-2
                py-2
                text-[10px]
                transition

                ${
                  isActive
                    ? "bg-green-50 text-green-600"
                    : "text-gray-400"
                }
              `}
            >
              <span className="text-lg">
                {item.icon}
              </span>

              <span>
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

