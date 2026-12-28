import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const googleAnalyticsId = "G-D4BZMN04ZF";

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
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${googleAnalyticsId}');
        `}
      </Script>
    </html>
  );
}
