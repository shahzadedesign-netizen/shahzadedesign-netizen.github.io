import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import BeforeAfterCarousel from "./BeforeAfterCarousel";
import AIVideoSection from "./AIVideoSection";
import HomeTop from "./HomeTop";
import LanguageSwitcher, { type SiteLocale } from "./LanguageSwitcher";
import { ReelsFAQ, ReelsServices } from "./ReelsServiceSections";
import ResponsiveVideo from "./ResponsiveVideo";
import { getCollectionImageAlt, getCollectionImages } from "../lib/collection-images";
import { getAIVideos } from "../lib/ai-videos";
import { aiVideoDescriptions, aiVideoTitles } from "../lib/ai-video-copy";
import { localizedCopy, sitePath } from "../lib/localized-copy";
import JsonLd from "./JsonLd";
import { organizationStructuredData } from "../lib/structured-data";

const image = (name: string) =>
  existsSync(join(process.cwd(), "public", "data", "images", name))
    ? `/data/images/${name}`
    : "";
const video = (name: string) =>
  existsSync(join(process.cwd(), "public", "data", "videos", name))
    ? `/data/videos/${name}`
    : "";

function MediaImage({ filename, alt, fit = "contain" }: { filename: string; alt: string; fit?: "contain" | "cover" }) {
  const src = image(filename);
  if (!src) return null;
  return <Image alt={alt} className={fit === "contain" ? "object-contain" : "object-cover"} fill sizes="(max-width: 800px) 50vw, 550px" src={src} unoptimized />;
}

export default function LocalizedHome({ locale }: { locale: "en" | "ar" }) {
  const copy = localizedCopy[locale];
  const direction = locale === "ar" ? "rtl" : "ltr";
  const projects = [
    { title: copy.projectTitles[0], followers: locale === "ar" ? "١٢٠ ألفاً" : "120K", theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]", beforeImage: image("ai-before.webp"), afterImage: image("ai-after.webp") },
    { title: copy.projectTitles[1], followers: locale === "ar" ? "٧٠ ألفاً" : "70K", theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]", beforeImage: image("instagram-before.webp"), afterImage: image("instagram-after-optimized.webp") },
    { title: copy.projectTitles[2], followers: locale === "ar" ? "٢٧ ألفاً" : "27K", theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]", beforeImage: image("medical-before.webp"), afterImage: image("medical-after.webp") },
    { title: copy.projectTitles[3], followers: locale === "ar" ? "٥ آلاف" : "5K", theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]", beforeImage: image("jewelry-before.webp"), afterImage: image("jewelry-after.webp") },
  ];
  const carouselLabels = locale === "ar"
    ? { carouselLabel: "نتائج المشاريع", slideDescription: "المشروع {current} من {total}: {title}", slideRole: "شريحة", result: "نتيجة موثّقة", stageDescription: "الحساب في بداية التعاون ونهايته", projectStageLabel: "حساب {project} في مرحلة {stage}", followers: "زيادة المتابعين", before: "قبل", after: "بعد", previous: "المشروع السابق", next: "المشروع التالي", showProject: "عرض مشروع {title}", pause: "إيقاف العرض التلقائي", resume: "متابعة العرض التلقائي", emptyImage: "لم تُضف صورة الحساب لمرحلة «{stage}» بعد." }
    : { carouselLabel: "Project results", slideDescription: "Project {current} of {total}: {title}", slideRole: "slide", result: "Recorded result", stageDescription: "The page at the start and end of the project", projectStageLabel: "{project} page at the {stage} stage", followers: "Follower growth", before: "Before", after: "After", previous: "Previous project", next: "Next project", showProject: "Show {title} project", pause: "Pause autoplay", resume: "Resume autoplay", emptyImage: "The page image for “{stage}” has not been added yet." };
  const videoFiles = ["v1", "v2", "v3", "v4"];
  const graphicFiles = ["g1-optimized.webp", "g2.jpg", "g3.jpg", "g4.jpg", "g5.jpg", "g6.jpg"];
  const collectionGraphicFiles = getCollectionImages().filter((item) => item.shape === "wide");
  const availableGraphicFiles = collectionGraphicFiles.length > 0
    ? collectionGraphicFiles
    : graphicFiles
        .filter((filename) => image(filename))
        .map((filename) => ({ filename, src: image(filename) }));

  return (
    <>
      <JsonLd data={organizationStructuredData(copy.name)} />
      <HomeTop
        direction={direction}
        heroContact={copy.heroContact}
        heroDescription={copy.heroDescription}
        heroTitle={copy.heroTitle}
        heroWork={copy.heroWork}
        homeHref={sitePath(locale)}
        lang={copy.lang}
        locale={locale as SiteLocale}
        name={copy.name}
        heroImageAlt={copy.heroImageAlt}
        heroNote={copy.heroNote}
        navLinks={[
          { href: "#videos", label: copy.navVideos },
          { href: "#ai-videos", label: copy.aiVideosNav },
          { href: "#growth", label: copy.navGrowth },
          { href: "#design", label: copy.navDesign },
          { href: "#about", label: copy.navAbout },
          { href: sitePath(locale, "blog"), label: copy.navBlog },
        ]}
      />

      <main className="mx-auto w-[calc(100%-32px)] max-w-[1100px]" dir={direction} lang={copy.lang}>

        <section className="scroll-mt-3 py-14" id="videos">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.videosTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.videosDescription}</p>
          <div className="portfolio-horizontal-scroll mt-6 grid grid-cols-4 gap-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:overflow-x-auto">
            {videoFiles.map((name, index) => <article className="flex min-w-0 flex-col items-center max-[800px]:w-[70%] max-[800px]:max-w-[220px] max-[800px]:flex-none max-[800px]:snap-start" key={name}>
              <ResponsiveVideo className="max-w-[220px] bg-[var(--media-bg)]" label={copy.videoCardTitles[index]} poster={image(`${name.toLowerCase()}.webp`)} src={video(`${name}.mp4`)} />
              <h3 className="mt-3 w-full max-w-[220px] text-start text-base font-black leading-7">{copy.videoCardTitles[index]}</h3>
              <p className="mt-3 max-w-[220px] text-sm leading-7 text-[var(--mute)]">{copy.videoDescriptions[index]}</p>
            </article>)}
          </div>
        </section>

        <AIVideoSection
          description={copy.aiVideosDescription}
          descriptions={aiVideoDescriptions[locale]}
          headings={aiVideoTitles[locale]}
          emptyMessage={copy.aiVideosEmpty}
          title={copy.aiVideosTitle}
          videos={getAIVideos()}
        />

        <section className="my-8 scroll-mt-3 rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-[32px_clamp(20px,5vw,48px)] sm:my-10" id="growth">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.growthTitle}</h2><p className="text-[var(--mute)]">{copy.growthDescription}</p>
          <div className="text-[clamp(3rem,10vw,6rem)] font-black leading-[1.4] text-[var(--accent-light)]">{copy.growthTotal}</div><p className="text-[var(--mute)]">{copy.growthTotalDescription}</p>
          <BeforeAfterCarousel direction={direction} labels={carouselLabels} projects={projects} />
        </section>

        <ReelsServices copy={copy} direction={direction} />

        <section className="scroll-mt-3 py-14" id="design">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.designTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.designDescription}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {availableGraphicFiles.map(({ filename, src }) => (
              <div
                className={`relative aspect-[7/5] overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--media-bg)] ${availableGraphicFiles.length === 1 ? "w-full max-w-[700px]" : "w-[calc(25%_-_12px)] max-[800px]:w-[calc(50%_-_8px)]"}`}
                key={filename}
              >
                <Image
                  alt={getCollectionImageAlt(filename, locale)}
                  className="object-contain"
                  fill
                  loading="lazy"
                  sizes={availableGraphicFiles.length === 1 ? "(max-width: 800px) 100vw, 700px" : "(max-width: 800px) 50vw, 275px"}
                  src={src}
                  unoptimized
                />
              </div>
            ))}
          </div>
        </section>

        <section className="my-14 grid grid-cols-[200px_1fr] items-center gap-8 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 max-[800px]:my-10 max-[800px]:grid-cols-1" id="about">
          <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full border border-[var(--line)] bg-[var(--peach)]"><MediaImage alt={copy.aboutImageAlt} filename="me.webp" fit="cover" /></div>
          <div><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.aboutTitle}</h2><p className="max-w-[70ch] text-[var(--mute)]">{copy.aboutDescription}</p></div>
        </section>

        <section className="py-14" id="blog">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.blogTitle}</h2><p className="max-w-[60ch] text-[var(--mute)]">{copy.blogDescription}</p></div><a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={sitePath(locale, "blog")}>{copy.allArticles}</a></div>
          <div className="mt-6 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">{copy.blogArticles.map((article) => <article className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6" key={article.slug}><p className="mb-2 text-sm font-semibold text-[var(--blue)]">{article.category}</p><h3 className="mb-2 text-xl font-black leading-8"><a className="hover:text-[var(--accent-light)]" href={sitePath(locale, `blog/${article.slug}`)}>{article.title}</a></h3><p className="mb-4 text-[var(--mute)]">{article.description}</p><a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={sitePath(locale, `blog/${article.slug}`)}>{copy.readArticle}</a></article>)}</div>
        </section>

        <ReelsFAQ copy={copy} />

        <section className="mt-14 mb-8 scroll-mt-3 rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-[40px_20px] text-center sm:p-[48px_32px] max-[800px]:mt-10" id="contact"><h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black">{copy.contactTitle}</h2><p className="mx-auto mb-6 max-w-[60ch] text-[var(--mute)]">{copy.contactDescription}</p><div className="flex flex-wrap justify-center gap-3"><a className="inline-flex min-h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C4DFF_0%,#9B5CF6_100%)] px-6 py-[10px] font-semibold text-white" href="https://t.me/reezinsta">{copy.telegram}</a><a className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--peach)] px-6 py-[10px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sky)]" href="tel:+989016652526">{copy.call}</a><a className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--peach)] px-6 py-[10px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sky)]" href="https://instagram.com/reezinsta">{copy.instagram}</a></div></section>
      </main>
    </>
  );
}
