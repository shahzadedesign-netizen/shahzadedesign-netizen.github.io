import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const googleAnalyticsId = "G-D4BZMN04ZF";

export const metadata: Metadata = {
  metadataBase: new URL("https://shahzadedesign-netizen.github.io"),
  title: "تدوین ریلز و ویدیوی تبلیغاتی اینستاگرام | رضا دورقی",
  description:
    "تدوین ریلز اینستاگرام و ویدیوهای تبلیغاتی و آموزشی؛ از ایده و سناریو تا تدوین و طراحی. نمونه‌کارها و نتایج پروژه‌های رضا دورقی را ببینید.",
  alternates: {
    canonical: "/",
    languages: { fa: "/", en: "/en/", ar: "/ar/" },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "رضا دورقی",
    title: "تدوین ریلز و ویدیوی تبلیغاتی اینستاگرام | رضا دورقی",
    description:
      "نمونه‌کارهای تدوین ریلز، ویدیوهای تبلیغاتی و محتوای آموزشی را ببینید.",
    url: "/",
  },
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
