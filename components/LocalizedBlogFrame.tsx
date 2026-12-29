import type { ReactNode } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { localizedCopy, sitePath, type LocalizedLocale } from "../lib/localized-copy";

export default function LocalizedBlogFrame({
  children,
  locale,
  path = "blog",
}: {
  children: ReactNode;
  locale: LocalizedLocale;
  path?: string;
}) {
  const copy = localizedCopy[locale];
  return (
    <div className="mx-auto min-h-screen w-[calc(100%-32px)] max-w-[900px]" dir={copy.dir} lang={copy.lang}>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] py-5">
        <a className="text-lg font-black" href={sitePath(locale)}>{copy.name}</a>
        <div className="flex flex-wrap items-center gap-4">
          <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a className="hover:text-[var(--blue)]" href={sitePath(locale, "blog")}>{copy.navBlog}</a>
            <a className="hover:text-[var(--blue)]" href={sitePath(locale, "#videos")}>{copy.navVideos}</a>
            <a className="rounded-full bg-[linear-gradient(135deg,#7C4DFF_0%,#9B5CF6_100%)] px-5 py-2 text-white" href={sitePath(locale, "#contact")}>{copy.heroContact}</a>
          </nav>
          <LanguageSwitcher current={locale} path={`/${path.replace(/^\/+|\/+$/g, "")}`} />
        </div>
      </header>
      <main className="pb-12">{children}</main>
      <footer className="border-t border-[var(--line)] py-5 text-sm text-[var(--mute)]">
        <a className="hover:text-[var(--blue)]" href={sitePath(locale)}>{copy.name}</a>
      </footer>
    </div>
  );
}
