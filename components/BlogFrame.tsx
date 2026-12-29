import type { ReactNode } from "react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function BlogFrame({ children, path = "/blog" }: { children: ReactNode; path?: string }) {
  return (
    <div className="mx-auto min-h-screen w-[calc(100%-32px)] max-w-[900px]">
      <header className="flex flex-wrap items-center justify-between gap-4 py-5">
        <a className="text-lg font-black" href="/">
          رضا دورقی
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a className="hover:text-[var(--blue)]" href="/blog/">مطالب</a>
            <a className="hover:text-[var(--blue)]" href="/#videos">نمونه‌کارها</a>
            <a className="rounded-full bg-[linear-gradient(135deg,#7C4DFF_0%,#9B5CF6_100%)] px-5 py-2 text-white" href="/#contact">گفت‌وگو دربارهٔ پروژه</a>
          </nav>
          <LanguageSwitcher current="fa" path={path} />
        </div>
      </header>
      <main className="pb-12">{children}</main>
      <footer className="border-t border-[var(--line)] py-5 text-sm text-[var(--mute)]">
        <a className="hover:text-[var(--blue)]" href="/">
          بازگشت به سایت رضا دورقی
        </a>
      </footer>
    </div>
  );
}
