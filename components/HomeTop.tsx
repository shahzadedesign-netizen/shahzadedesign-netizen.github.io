import Image from "next/image";
import type { ReactNode } from "react";
import LanguageSwitcher, { type SiteLocale } from "./LanguageSwitcher";
import WorkMarquee from "./WorkMarquee";
import styles from "./HomeTop.module.css";

type HomeTopProps = {
  locale: SiteLocale;
  lang: string;
  direction: "rtl" | "ltr";
  name: string;
  homeHref: string;
  navLinks: { href: string; label: string }[];
  heroTitle: ReactNode;
  heroDescription: string;
  heroNote: string;
  heroImageAlt: string;
  heroWork: string;
  heroContact: string;
};

export default function HomeTop({
  locale,
  lang,
  direction,
  name,
  homeHref,
  navLinks,
  heroTitle,
  heroDescription,
  heroNote,
  heroImageAlt,
  heroWork,
  heroContact,
}: HomeTopProps) {
  return (
    <section className={styles.shell} dir={direction} lang={lang}>
      <div className={styles.container}>
        <header className={styles.header}>
          <a className={styles.brand} href={homeHref}>{name}</a>
          <nav aria-label={name} className={styles.navigation}>
            {navLinks.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
          <LanguageSwitcher current={locale} variant="dark" />
        </header>

        <div className={styles.hero}>
          <div className={styles.copy}>
            <h1 className={styles.title}>{heroTitle}</h1>
            <p className={styles.description}>{heroDescription}</p>
            <p className={styles.heroNote}>{heroNote}</p>
            <div className={styles.actions}>
              <a className={`${styles.button} ${styles.primary}`} href="#videos">
                {heroWork}
              </a>
              <a className={`${styles.button} ${styles.secondary}`} href="#contact">
                {heroContact}
              </a>
            </div>
          </div>

          <div className={styles.portraitFrame}>
            <Image
              alt={heroImageAlt}
              className={styles.portraitImage}
              fill
              preload
              sizes="(max-width: 800px) 90vw, 440px"
              src="/data/images/me-hero.webp"
              unoptimized
            />
            <div className={styles.portraitCaption}>
              <strong className={styles.portraitName}>{name}</strong>
              <p className={styles.portraitRole}>{heroTitle}</p>
            </div>
          </div>
        </div>
      </div>

      <WorkMarquee />
    </section>
  );
}
