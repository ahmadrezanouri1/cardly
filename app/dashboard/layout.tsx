"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { 
  LayoutDashboard, 
  WalletCards, 
  PieChart, 
  Crown, 
  Settings, 
  User, 
  Plus 
} from "lucide-react";

type MenuItem = {
  title: string;
  href: string;
  icon: any;
};

const menuItems: MenuItem[] = [
  {
    title: "داشبورد",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "کارت‌های من",
    href: "/dashboard/cards",
    icon: WalletCards,
  },
  {
    title: "آمار و گزارش",
    href: "/dashboard/analytics",
    icon: PieChart,
  },
  {
    title: "اشتراک و پرو",
    href: "/dashboard/billing",
    icon: Crown,
  },
];

const bottomItems: MenuItem[] = [
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "پروفایل",
    href: "/dashboard/profile",
    icon: User,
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
      (item.href !== "/dashboard" && pathname.startsWith(item.href))
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* =====================================================
          DESKTOP SIDEBAR
      ===================================================== */}
      <aside className="fixed right-0 top-0 z-40 hidden h-screen w-72 border-l border-slate-100 bg-white/80 backdrop-blur-xl lg:flex lg:flex-col">
        {/* Logo */}
        <div className="px-8 pb-6 pt-8">
          <Link href="/dashboard" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <Logo className="h-10 w-10 text-emerald-600" />
            <div>
              <div className="text-lg font-black tracking-tight text-slate-800">Cartly</div>
              <div className="text-[11px] font-medium text-slate-400">کارت‌های دیجیتال</div>
            </div>
          </Link>
        </div>

        {/* Create Button */}
        <div className="mb-8 px-6">
          <Link
            href="/dashboard/cards/create"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white shadow-[0_8px_30px_rgb(5,150,105,0.2)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(5,150,105,0.3)] hover:bg-emerald-500"
          >
            <Plus className="w-5 h-5" />
            ساخت کارت جدید
          </Link>
        </div>

        {/* Main Menu */}
        <div className="px-4 flex-1">
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = isMenuActive(item);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-50/80 text-emerald-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Icon
                    strokeWidth={isActive ? 2.5 : 2}
                    className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      isActive ? "text-emerald-600" : "text-slate-400"
                    }`}
                  />
                  <span className="flex-1">{item.title}</span>
                  {item.href === "/dashboard/billing" && (
                    <span className="rounded-lg bg-emerald-100/50 px-2 py-0.5 text-[10px] font-black text-emerald-600 tracking-wider">
                      PRO
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Menu & Profile */}
        <div className="mt-auto px-4 pb-6">
          <nav className="space-y-1.5 mb-6">
            {bottomItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-50/80 text-emerald-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <Icon
                    strokeWidth={isActive ? 2.5 : 2}
                    className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      isActive ? "text-emerald-600" : "text-slate-400"
                    }`}
                  />
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* User Minimal */}
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 px-4 py-2 transition-opacity hover:opacity-80"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white shadow-sm">
              AR
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">احمدرضا</p>
              <p className="truncate text-[11px] font-medium text-slate-400">حساب کاربری</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* =====================================================
          MOBILE HEADER
      ===================================================== */}
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/80 px-5 backdrop-blur-xl lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-emerald-600" />
          <span className="font-black text-slate-800 tracking-tight">Cartly</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/billing"
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
              pathname.startsWith("/dashboard/billing")
                ? "bg-emerald-50 text-emerald-600"
                : "bg-slate-50 text-slate-400"
            }`}
          >
            <Crown className="w-5 h-5" />
          </Link>
          <Link
            href="/dashboard/cards/create"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
          >
            <Plus className="w-5 h-5" />
          </Link>
        </div>
      </header>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <main className="min-h-screen pb-24 lg:mr-72 lg:pb-0">
        {children}
      </main>

      {/* =====================================================
          MOBILE BOTTOM NAV
      ===================================================== */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-slate-100 bg-white/90 px-2 pb-safe pt-2 backdrop-blur-xl lg:hidden">
        {[...menuItems, bottomItems[1]].map((item) => {
          const isActive = isMenuActive(item);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex w-16 flex-col items-center gap-1 rounded-2xl p-2 transition-all ${
                isActive ? "text-emerald-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                  isActive ? "bg-emerald-50" : "bg-transparent"
                }`}
              >
                <Icon strokeWidth={isActive ? 2.5 : 2} className="h-5 w-5" />
              </div>
              <span className={`text-[10px] ${isActive ? "font-bold" : "font-medium"}`}>
                {item.title === "اشتراک و پرو" ? "اشتراک" : item.title}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}