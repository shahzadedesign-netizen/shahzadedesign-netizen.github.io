import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import BeforeAfterCarousel from "./BeforeAfterCarousel";
import LanguageSwitcher, { type SiteLocale } from "./LanguageSwitcher";
import { localizedCopy, sitePath } from "../lib/localized-copy";

const image = (name: string) =>
  existsSync(join(process.cwd(), "public", "data", "images", name))
    ? `/data/images/${name}`
    : "";
const video = (name: string) =>
  existsSync(join(process.cwd(), "public", "data", "videos", name))
    ? `/data/videos/${name}`
    : "";

function MediaImage({ filename, alt }: { filename: string; alt: string }) {
  const src = image(filename);
  if (!src) return null;
  return <Image alt={alt} className="object-cover" fill sizes="(max-width: 800px) 50vw, 550px" src={src} unoptimized />;
}

export default function LocalizedHome({ locale }: { locale: "en" | "ar" }) {
  const copy = localizedCopy[locale];
  const direction = locale === "ar" ? "rtl" : "ltr";
  const banner = image(locale === "en" ? "showreelen.png" : "showreelar.png");
  const projects = [
    { title: copy.projectTitles[0], followers: locale === "ar" ? "١٢٠ ألفاً" : "120K", theme: "bg-[linear-gradient(135deg,#7141c8,#ba54cc)]", beforeImage: image("ai-before.webp"), afterImage: image("ai-after.webp") },
    { title: copy.projectTitles[1], followers: locale === "ar" ? "٧٠ ألفاً" : "70K", theme: "bg-[linear-gradient(135deg,#197aa8,#55c9bd)]", beforeImage: image("instagram-before.webp"), afterImage: image("instagram-after.webp") },
    { title: copy.projectTitles[2], followers: locale === "ar" ? "٢٧ ألفاً" : "27K", theme: "bg-[linear-gradient(135deg,#db7758,#f2b467)]", beforeImage: image("medical-before.webp"), afterImage: image("medical-after.webp") },
    { title: copy.projectTitles[3], followers: locale === "ar" ? "٥ آلاف" : "5K", theme: "bg-[linear-gradient(135deg,#4c5aa7,#8b82df)]", beforeImage: image("jewelry-before.webp"), afterImage: image("jewelry-after.webp") },
  ];
  const carouselLabels = locale === "ar"
    ? { carouselLabel: "نتائج المشاريع", slideDescription: "المشروع {current} من {total}: {title}", slideRole: "شريحة", result: "نتيجة موثّقة", stageDescription: "الحساب في بداية التعاون ونهايته", followers: "زيادة المتابعين", before: "قبل", after: "بعد", previous: "المشروع السابق", next: "المشروع التالي", showProject: "عرض مشروع {title}", pause: "إيقاف العرض التلقائي", resume: "متابعة العرض التلقائي", emptyImage: "لم تُضف صورة الحساب لمرحلة «{stage}» بعد." }
    : { carouselLabel: "Project results", slideDescription: "Project {current} of {total}: {title}", slideRole: "slide", result: "Recorded result", stageDescription: "The page at the start and end of the project", followers: "Follower growth", before: "Before", after: "After", previous: "Previous project", next: "Next project", showProject: "Show {title} project", pause: "Pause autoplay", resume: "Resume autoplay", emptyImage: "The page image for “{stage}” has not been added yet." };
  const videoFiles = ["v1", "v2", "v3", "v4"];

  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[1100px]" dir={direction} lang={copy.lang}>
      <header className="flex flex-wrap items-center justify-between gap-4 py-5">
        <a className="text-lg font-black" href={sitePath(locale)}>{copy.name}</a>
        <div className="flex flex-wrap items-center gap-4">
          <nav className="flex flex-wrap gap-3 text-sm font-semibold">
            <a href="#videos">{copy.navVideos}</a><a href="#design">{copy.navDesign}</a><a href="#growth">{copy.navGrowth}</a><a href="#about">{copy.navAbout}</a><a href={sitePath(locale, "blog")}>{copy.navBlog}</a>
          </nav>
          <LanguageSwitcher current={locale as SiteLocale} />
        </div>
      </header>

      <main>
        <section className="grid grid-cols-[1fr_1.15fr] items-center gap-10 py-10 max-[800px]:grid-cols-1">
          <div>
            <h1 className="text-[clamp(2.2rem,5.5vw,4rem)] font-black leading-[1.25]">{copy.heroTitle}</h1>
            <p className="my-4 mb-6 max-w-[60ch] text-[1.15rem] text-[var(--mute)]">{copy.heroDescription}</p>
            <div className="flex flex-wrap gap-3">
              <a className="rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white" href="#videos">{copy.heroWork}</a>
              <a className="rounded-full bg-[var(--sky)] px-6 py-[10px] font-semibold" href="#contact">{copy.heroContact}</a>
            </div>
          </div>
          {banner ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))]">
              <Image
                alt={copy.heroTitle}
                className="object-contain"
                fill
                sizes="(max-width: 800px) 100vw, 550px"
                src={banner}
                unoptimized
              />
            </div>
          ) : (
            <div className="aspect-video w-full rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))]" />
          )}
        </section>

        <nav aria-label={copy.name} className="my-2 mb-10 grid grid-cols-5 gap-[6px] max-[800px]:grid-cols-2">
          {[ [copy.navVideos, "#videos", "var(--peach)"], [copy.navDesign, "#design", "var(--lilac)"], [copy.navGrowth, "#growth", "var(--mint)"], [copy.navAbout, "#about", "var(--sky)"], [copy.navBlog, sitePath(locale, "blog"), "var(--peach)"] ].map(([label, href, color]) => <a className="rounded-xl p-[14px_12px] font-semibold transition-transform hover:-translate-y-1" href={href} key={label} style={{ backgroundColor: color }}>{label}</a>)}
        </nav>

        <section className="scroll-mt-3 py-14" id="videos">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.videosTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.videosDescription}</p>
          <div className="mt-6 grid grid-cols-4 gap-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:overflow-x-auto">
            {videoFiles.map((name, index) => <article className="flex min-w-0 flex-col items-center max-[800px]:w-[70%] max-[800px]:max-w-[220px] max-[800px]:flex-none max-[800px]:snap-start" key={name}>
              <video aria-label={`${copy.videosTitle} ${index + 1}`} className="aspect-[9/16] w-full max-w-[220px] rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))] object-cover" controls playsInline poster={image(`${name}.webp`) || undefined} preload="none" src={video(`${name}.mp4`)} />
              <p className="mt-3 max-w-[220px] text-sm leading-7 text-[var(--mute)]">{copy.videoDescriptions[index]}</p>
            </article>)}
          </div>
        </section>

        <section className="scroll-mt-3 py-14" id="design">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.designTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.designDescription}</p>
          <div className="mt-6 grid auto-rows-[220px] grid-cols-4 gap-4 max-[800px]:auto-rows-[170px] max-[800px]:grid-cols-2">
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[18px] bg-[var(--peach)]"><MediaImage alt={copy.designAlt} filename="g1.webp" /></div>
            {(["g2.jpg", "g3.jpg", "g4.jpg", "g5.jpg" ]).map((file) => <div className="relative overflow-hidden rounded-[18px] bg-[var(--mint)]" key={file}><MediaImage alt={copy.designAlt} filename={file} /></div>)}
            <div className="relative col-span-2 overflow-hidden rounded-[18px] bg-[var(--lilac)]"><MediaImage alt={copy.designAlt} filename="g6.jpg" /></div>
          </div>
        </section>

        <section className="scroll-mt-3 rounded-[32px] bg-[var(--mint)] p-[32px_clamp(20px,5vw,48px)]" id="growth">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.growthTitle}</h2><p className="text-[var(--mute)]">{copy.growthDescription}</p>
          <div className="text-[clamp(3rem,10vw,6rem)] font-black leading-[1.4] text-[var(--blue)]">{copy.growthTotal}</div><p className="text-[var(--mute)]">{copy.growthTotalDescription}</p>
          <BeforeAfterCarousel direction={direction} labels={carouselLabels} projects={projects} />
        </section>

        <section className="grid grid-cols-[200px_1fr] items-center gap-8 py-14 max-[800px]:grid-cols-1" id="about">
          <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-[var(--peach)]"><MediaImage alt={copy.name} filename="me.webp" /></div>
          <div><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.aboutTitle}</h2><p className="max-w-[70ch] text-[var(--mute)]">{copy.aboutDescription}</p></div>
        </section>

        <section className="py-14" id="blog">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.blogTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.blogDescription}</p></div><a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={sitePath(locale, "blog")}>{copy.allArticles}</a></div>
          <div className="mt-6 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">{copy.blogArticles.map((article) => <article className="rounded-[22px] border border-[var(--lilac)] bg-white p-6" key={article.slug}><p className="mb-2 text-sm font-semibold text-[var(--blue)]">{article.category}</p><h3 className="mb-2 text-xl font-black leading-8"><a href={sitePath(locale, `blog/${article.slug}`)}>{article.title}</a></h3><p className="mb-4 text-[var(--mute)]">{article.description}</p><a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={sitePath(locale, `blog/${article.slug}`)}>{copy.readArticle}</a></article>)}</div>
        </section>

        <section className="mb-8 scroll-mt-3 rounded-[32px] bg-[var(--sky)] p-[48px_20px] text-center" id="contact"><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.contactTitle}</h2><p className="mx-auto mb-6 max-w-[60ch] text-[var(--mute)]">{copy.contactDescription}</p><div className="flex flex-wrap justify-center gap-3"><a className="rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white" href="https://t.me/reezinsta">{copy.telegram}</a><a className="rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white" href="tel:+989016652526">{copy.call}</a><a className="rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white" href="https://instagram.com/reezinsta">{copy.instagram}</a></div></section>
      </main>
    </div>
  );
}
