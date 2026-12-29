export type SiteLocale = "fa" | "en" | "ar";

const languageNames: Record<SiteLocale, string> = {
  fa: "فارسی",
  en: "English",
  ar: "العربية",
};

const localeRoots: Record<SiteLocale, string> = {
  fa: "",
  en: "/en",
  ar: "/ar",
};

export default function LanguageSwitcher({
  current,
  path = "",
  variant = "default",
}: {
  current: SiteLocale;
  path?: string;
  variant?: "default" | "dark";
}) {
  return (
    <nav
      aria-label={current === "ar" ? "اختيار اللغة" : current === "en" ? "Choose language" : "انتخاب زبان"}
      className="flex items-center gap-2 text-xs font-semibold sm:text-sm"
    >
      {(["fa", "en", "ar"] as const).map((locale) => {
        const normalizedPath = path
          ? `/${path.replace(/^\/+|\/+$/g, "")}/`
          : "/";
        const href = `${localeRoots[locale]}${normalizedPath}`;

        return (
          <a
            aria-current={current === locale ? "page" : undefined}
            className={`rounded-full px-2.5 py-1 transition-colors ${variant === "dark"
              ? current === locale
                ? "bg-white/10 text-[#F8F7FF]"
                : "text-[#C5C0DD] hover:bg-white/10 hover:text-white"
              : current === locale
                ? "border border-[var(--line)] bg-[var(--peach)] text-[var(--ink)]"
                : "text-[var(--mute)] hover:bg-[var(--peach)] hover:text-[var(--ink)]"}`}
            href={href}
            hrefLang={locale}
            key={locale}
          >
            {languageNames[locale]}
          </a>
        );
      })}
    </nav>
  );
}
