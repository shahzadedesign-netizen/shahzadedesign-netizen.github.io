import type { ReactNode } from "react";

export default function BlogFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen w-[calc(100%-32px)] max-w-[900px]">
      <header className="flex flex-wrap items-center justify-between gap-4 py-5">
        <a className="text-lg font-black" href="/">
          رضا دورقی
        </a>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold">
          <a className="hover:text-[var(--blue)]" href="/blog/">
            مطالب
          </a>
          <a className="hover:text-[var(--blue)]" href="/#videos">
            نمونه‌کارها
          </a>
          <a className="rounded-full bg-[var(--blue)] px-5 py-2 text-white" href="/#contact">
            گفت‌وگو دربارهٔ پروژه
          </a>
        </nav>
      </header>
      <main className="pb-12">{children}</main>
      <footer className="border-t border-[var(--lilac)] py-5 text-sm text-[var(--mute)]">
        <a className="hover:text-[var(--blue)]" href="/">
          بازگشت به سایت رضا دورقی
        </a>
      </footer>
    </div>
  );
}
