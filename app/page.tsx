import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import BeforeAfterCarousel from "../components/BeforeAfterCarousel";

const dataImage = (filename: string) =>
  existsSync(join(process.cwd(), "public", "data", "images", filename))
    ? `/data/images/${filename}`
    : "";

const dataVideo = (filename: string) =>
  existsSync(join(process.cwd(), "public", "data", "videos", filename))
    ? `/data/videos/${filename}`
    : "";

const showreelVideo = dataVideo("showreel.mp4");
const showreelPoster = dataImage("showreel.webp");

const buttonClassName =
  "inline-block rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white focus-visible:outline-3 focus-visible:outline-[var(--blue)] focus-visible:outline-offset-[3px]";

const screenClassName =
  "block aspect-[16/9] w-full rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))] object-cover";

const reelClassName =
  "block aspect-[9/16] w-full max-w-[220px] rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))] object-cover";

const descriptionClassName = "max-w-[60ch] text-[var(--mute)]";

const videoProjects = [
  {
    src: dataVideo("v1.mp4"),
    poster: dataImage("v1.webp"),
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: dataVideo("v2.mp4"),
    poster: dataImage("v2.webp"),
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: dataVideo("v3.mp4"),
    poster: dataImage("v3.webp"),
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: dataVideo("v4.mp4"),
    poster: dataImage("v4.webp"),
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
];

function DataImage({
  filename,
  alt,
  sizes,
}: {
  filename: string;
  alt: string;
  sizes: string;
}) {
  const src = dataImage(filename);

  if (!src) return null;

  return (
    <Image
      className="object-cover"
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading="lazy"
      unoptimized
    />
  );
}

const growthProjects = [
  {
    title: "آموزش هوش مصنوعی",
    followers: "۱۲۰ هزار",
    theme: "bg-[linear-gradient(135deg,#7141c8,#ba54cc)]",
    beforeImage: dataImage("ai-before.webp"),
    afterImage: dataImage("ai-after.webp"),
  },
  {
    title: "آموزش اینستاگرام",
    followers: "۷۰ هزار",
    theme: "bg-[linear-gradient(135deg,#197aa8,#55c9bd)]",
    beforeImage: dataImage("instagram-before.webp"),
    afterImage: dataImage("instagram-after.webp"),
  },
  {
    title: "پزشکی",
    followers: "۲۷ هزار",
    theme: "bg-[linear-gradient(135deg,#db7758,#f2b467)]",
    beforeImage: dataImage("medical-before.webp"),
    afterImage: dataImage("medical-after.webp"),
  },
  {
    title: "طلا و جواهر",
    followers: "۵ هزار",
    theme: "bg-[linear-gradient(135deg,#4c5aa7,#8b82df)]",
    beforeImage: dataImage("jewelry-before.webp"),
    afterImage: dataImage("jewelry-after.webp"),
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[1100px]">
      <header className="flex items-center justify-between py-5">
        <strong>رضا دورقی</strong>
        <a className={buttonClassName} href="#contact">
          تماس با من
        </a>
      </header>

      <main>
        <div className="grid grid-cols-[1fr_1.15fr] items-center gap-10 py-10 max-[800px]:grid-cols-1">
          <div>
            <h1 className="text-[clamp(2.2rem,5.5vw,4rem)] font-black leading-[1.35]">
              تدوینگر
              <br />و طراح گرافیک
            </h1>
            <p className={`${descriptionClassName} my-4 mb-6 text-[1.15rem]`}>
              ویدیوهایی که دیده می‌شن و طرح‌هایی که تو ذهن می‌مونن؛ برای پیج و
              برند شما.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className={buttonClassName} href="#videos">
                دیدن نمونه‌کارها
              </a>
              <a
                className="inline-block rounded-full bg-[var(--sky)] px-6 py-[10px] font-semibold text-[var(--ink)] focus-visible:outline-3 focus-visible:outline-[var(--blue)] focus-visible:outline-offset-[3px]"
                href="#contact"
              >
                سفارش پروژه
              </a>
            </div>
          </div>
          {showreelVideo ? (
            <video
              className={screenClassName}
              controls
              playsInline
              preload="none"
              poster={showreelPoster || undefined}
              src={showreelVideo}
              aria-label="شوریل"
            />
          ) : showreelPoster ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[var(--ink)]">
              <Image
                className="object-contain"
                src={showreelPoster}
                alt="کاور ویدیوی اصلی"
                fill
                sizes="(max-width: 800px) 100vw, 550px"
                unoptimized
              />
            </div>
          ) : (
            <div className={screenClassName} aria-hidden="true" />
          )}
        </div>

        <nav
          className="my-2 mb-10 grid grid-cols-[3fr_3fr_2fr_2fr] gap-[6px] max-[800px]:grid-cols-2"
          aria-label="بخش‌های صفحه"
        >
          <a
            className="rounded-xl bg-[var(--peach)] p-[14px_12px] font-semibold transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            href="#videos"
          >
            تدوین ویدیو
          </a>
          <a
            className="rounded-xl bg-[var(--lilac)] p-[14px_12px] font-semibold transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            href="#design"
          >
            طراحی گرافیک
          </a>
          <a
            className="rounded-xl bg-[var(--mint)] p-[14px_12px] font-semibold transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            href="#growth"
          >
            رشد پیج
          </a>
          <a
            className="rounded-xl bg-[var(--sky)] p-[14px_12px] font-semibold transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            href="#about"
          >
            درباره من
          </a>
        </nav>

        <section className="scroll-mt-3 py-14" id="videos">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            تدوین ویدیو
          </h2>
          <p className={descriptionClassName}>
            ریلز، تبلیغاتی و آموزشی؛ با ریتمی که مخاطب رو تا آخر نگه می‌داره.
          </p>
          <div className="mt-6 grid grid-cols-4 gap-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:snap-mandatory max-[800px]:overflow-x-auto">
            {videoProjects.map((video) => (
              <article
                className="flex min-w-0 flex-col items-center max-[800px]:w-[70%] max-[800px]:max-w-[220px] max-[800px]:flex-none max-[800px]:snap-start"
                key={video.src}
              >
                <video
                  className={reelClassName}
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  src={video.src}
                />
                <p className="mt-3 max-w-[220px] text-sm leading-7 text-[var(--mute)]">
                  {video.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="scroll-mt-3 py-14" id="design">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            طراحی گرافیک
          </h2>
          <p className={descriptionClassName}>
            از پست و استوری تا طرح تبلیغاتی، هماهنگ با هویت برند شما.
          </p>
          <div className="mt-6 grid auto-rows-[220px] grid-cols-4 gap-4 max-[800px]:auto-rows-[170px] max-[800px]:grid-cols-2">
            <div className="relative col-span-2 row-span-2 min-h-0 overflow-hidden rounded-[18px] bg-[var(--peach)]">
              <DataImage
                filename="g1.webp"
                alt="نمونه طراحی ۱"
                sizes="(max-width: 800px) 50vw, 550px"
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <DataImage
                filename="g2.jpg"
                alt="نمونه طراحی ۲"
                sizes="(max-width: 800px) 50vw, 275px"
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <DataImage
                filename="g3.jpg"
                alt="نمونه طراحی ۳"
                sizes="(max-width: 800px) 50vw, 275px"
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <DataImage
                filename="g4.jpg"
                alt="نمونه طراحی ۴"
                sizes="(max-width: 800px) 50vw, 275px"
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <DataImage
                filename="g5.jpg"
                alt="نمونه طراحی ۵"
                sizes="(max-width: 800px) 50vw, 275px"
              />
            </div>
            <div className="relative col-span-2 min-h-0 overflow-hidden rounded-[18px] bg-[var(--lilac)]">
              <DataImage
                filename="g6.jpg"
                alt="نمونه طراحی ۶"
                sizes="(max-width: 800px) 100vw, 550px"
              />
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-3 rounded-[32px] bg-[var(--mint)] p-[40px_clamp(20px,5vw,56px)]"
          id="growth"
        >
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            می‌خواید پیجتون هم رشد کنه؟
          </h2>
          <p className={descriptionClassName}>
            استراتژی، سناریو و محتوا رو متناسب با هدف پیج شما می‌چینم.
          </p>
          <div className="text-[clamp(3rem,10vw,6rem)] font-black leading-[1.4] text-[var(--blue)]">
            ۲۲۲ هزار
          </div>
          <p className={descriptionClassName}>
            فالوور جذب‌شده در ۴ پروژه اخیر، هر کدام در ۶۰ روز
          </p>
          <BeforeAfterCarousel projects={growthProjects} />
        </section>

        <section
          className="grid scroll-mt-3 grid-cols-[240px_1fr] items-center gap-8 py-14 max-[800px]:grid-cols-1"
          id="about"
        >
          <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-[var(--peach)] min-[801px]:max-w-none">
            <DataImage filename="me.webp" alt="رضا دورقی" sizes="240px" />
          </div>
          <div>
            <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
              من رضا هستم
            </h2>
            <p className={descriptionClassName}>
              بیش از ۷ سال در تولید محتوای بصری کار کرده‌ام. تدوین، طراحی و
              استراتژی محتوا رو کنار هم انجام می‌دم تا لازم نباشه بین چند نفر
              هماهنگی کنید.
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-2 [direction:ltr]">
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                Premiere Pro
              </span>
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                After Effects
              </span>
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                Photoshop
              </span>
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                Audition
              </span>
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                Figma
              </span>
              <span className="rounded-full bg-[var(--lilac)] px-4 py-[6px] font-semibold">
                Blender
              </span>
            </div>
          </div>
        </section>

        <section
          className="mb-8 scroll-mt-3 rounded-[32px] bg-[var(--sky)] p-[48px_20px] text-center"
          id="contact"
        >
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            پروژه‌تون رو برام بفرستید
          </h2>
          <p className={`${descriptionClassName} mx-auto mb-6`}>
            بگید چی لازم دارید: تدوین، طراحی یا رشد پیج.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a className={buttonClassName} href="https://t.me/reezinsta">
              پیام در تلگرام
            </a>
            <a className={buttonClassName} href="tel:+989016652526">
              تماس تلفنی
            </a>
            <a className={buttonClassName} href="https://instagram.com/reezinsta">
              اینستاگرام
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
