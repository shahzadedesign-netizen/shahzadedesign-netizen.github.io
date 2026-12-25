import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "رضا دورقی | تدوین ویدیو، طراحی گرافیک و رشد اینستاگرام",
  description:
    "تدوین ریلز و ویدیوهای تبلیغاتی، طراحی گرافیک و برنامه‌ریزی محتوای اینستاگرام. نمونه‌کارها و نتایج پروژه‌ها را ببینید.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] leading-[1.9]">
        {children}
      </body>
    </html>
  );
}
