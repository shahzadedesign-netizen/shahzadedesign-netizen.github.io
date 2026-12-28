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
}: {
  current: SiteLocale;
  path?: string;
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
            className={`rounded-full px-2.5 py-1 transition-colors ${current === locale ? "bg-[var(--ink)] text-white" : "text-[var(--mute)] hover:bg-white hover:text-[var(--ink)]"}`}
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
