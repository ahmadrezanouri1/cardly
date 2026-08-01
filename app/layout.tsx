import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cardly | پنل کارت‌های ممبرشیپ",
  description: "سرویس ساخت کارت عضویت دیجیتال برای باشگاه‌ها، فروشگاه‌ها و جامعه‌ها",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
