import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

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

function ProjectPagePreview({
  project,
  stage,
  src,
}: {
  project: string;
  stage: "قبل" | "بعد";
  src: string;
}) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] border border-white/80 bg-white shadow-[0_10px_24px_rgba(20,25,55,.2)]">
      {src ? (
        <Image
          className="object-cover"
          src={src}
          alt={`صفحه ${project} ${stage} از پروژه`}
          fill
          sizes="(max-width: 700px) 42vw, 220px"
          unoptimized
        />
      ) : (
        <div className="absolute inset-0 flex flex-col bg-white p-2 text-[var(--ink)] sm:p-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 text-[9px] font-bold sm:text-[10px]">
            <span className="truncate">پیج نمونه</span>
            <span aria-hidden="true">•••</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 sm:gap-2">
            <div
              className={`size-7 shrink-0 rounded-full border-2 border-white shadow-sm sm:size-9 ${stage === "قبل" ? "bg-[linear-gradient(135deg,#c8c0eb,#e9e5fa)]" : "bg-[linear-gradient(135deg,#3556e8,#8ac9ff)]"}`}
            />
            <div className="min-w-0 flex-1">
              <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-1 h-1 w-3/5 rounded-full bg-slate-100" />
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[7px] leading-3 text-slate-500 sm:text-[8px]">
            <span><b className="block text-[9px] text-slate-700">—</b>پست</span>
            <span><b className="block text-[9px] text-slate-700">—</b>دنبال‌کننده</span>
            <span><b className="block text-[9px] text-slate-700">—</b>دنبال‌شونده</span>
          </div>
          <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-1 overflow-hidden rounded-md">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                className={`rounded-[3px] ${stage === "قبل" ? (index % 2 ? "bg-[linear-gradient(145deg,#eeeaf8,#d9d4eb)]" : "bg-[linear-gradient(145deg,#e8eaf0,#cfd3df)]") : (index % 2 ? "bg-[linear-gradient(145deg,#ccefff,#92c6ef)]" : "bg-[linear-gradient(145deg,#c9f0e2,#74c6af)]")}`}
                key={index}
              />
            ))}
          </div>
          <span className="mt-1 truncate text-center text-[8px] text-slate-400 sm:text-[9px]">
            جای تصویر واقعی {stage}
          </span>
        </div>
      )}
      <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[var(--ink)] shadow-sm">
        {stage}
      </span>
    </div>
  );
}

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
          <div className="mt-8 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            {growthProjects.map((project) => (
              <article
                className="rounded-[24px] bg-white/75 p-2.5 shadow-[0_12px_30px_rgba(27,36,64,.08)] sm:p-3"
                key={project.title}
              >
                <div
                  className={`relative overflow-hidden rounded-[19px] p-3 sm:p-4 ${project.theme}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-8 -top-8 size-36 rounded-full bg-white/10 blur-2xl"
                  />
                  <div className="relative mb-3 flex items-start justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold sm:text-base">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-white/85 sm:text-xs">
                        مقایسه صفحه قبل و بعد
                      </p>
                    </div>
                    <div className="shrink-0 rounded-[14px] bg-white/95 px-2.5 py-1 text-right text-[var(--ink)] sm:px-3">
                      <b className="block text-sm sm:text-base">
                        {project.followers}
                      </b>
                      <span className="block text-[9px] text-[var(--mute)] sm:text-[10px]">
                        فالوور جذب‌شده
                      </span>
                    </div>
                  </div>
                  <div className="relative grid grid-cols-[minmax(0,1fr)_26px_minmax(0,1fr)] items-center gap-2 sm:gap-3">
                    <ProjectPagePreview
                      project={project.title}
                      stage="قبل"
                      src={project.beforeImage}
                    />
                    <span
                      aria-label="تغییر از قبل به بعد"
                      className="grid size-7 place-items-center rounded-full bg-white/95 text-lg font-black text-[var(--blue)] shadow-sm"
                    >
                      ←
                    </span>
                    <ProjectPagePreview
                      project={project.title}
                      stage="بعد"
                      src={project.afterImage}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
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
