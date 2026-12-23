import Image from "next/image";

const buttonClassName =
  "inline-block rounded-full bg-[var(--blue)] px-6 py-[10px] font-semibold text-white focus-visible:outline-3 focus-visible:outline-[var(--blue)] focus-visible:outline-offset-[3px]";

const screenClassName =
  "block aspect-[16/9] w-full rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))] object-cover";

const reelClassName =
  "block aspect-[9/16] w-full max-w-[220px] rounded-[24px] bg-[linear-gradient(135deg,var(--sky),var(--lilac),var(--peach))] object-cover";

const descriptionClassName = "max-w-[60ch] text-[var(--mute)]";

const videoProjects = [
  {
    src: "/videos/v1.mp4",
    poster: "/images/v1.jpg",
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: "/videos/v2.mp4",
    poster: "/images/v2.jpg",
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: "/videos/v3.mp4",
    poster: "/images/v3.jpg",
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
  },
  {
    src: "/videos/v4.mp4",
    poster: "/images/v4.jpg",
    description: "ایده، مراحل ساخت و روند تدوین این ویدیو را اینجا توضیح بدهید.",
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
          <video
            className={screenClassName}
            controls
            playsInline
            preload="none"
            poster="/images/showreel.jpg"
            src="/videos/showreel.mp4"
            aria-label="شوریل"
          />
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
              <Image
                className="object-cover"
                src="/images/g1.jpg"
                alt="نمونه طراحی ۱"
                fill
                sizes="(max-width: 800px) 50vw, 550px"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <Image
                className="object-cover"
                src="/images/g2.jpg"
                alt="نمونه طراحی ۲"
                fill
                sizes="(max-width: 800px) 50vw, 275px"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <Image
                className="object-cover"
                src="/images/g3.jpg"
                alt="نمونه طراحی ۳"
                fill
                sizes="(max-width: 800px) 50vw, 275px"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <Image
                className="object-cover"
                src="/images/g4.jpg"
                alt="نمونه طراحی ۴"
                fill
                sizes="(max-width: 800px) 50vw, 275px"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[var(--mint)]">
              <Image
                className="object-cover"
                src="/images/g5.jpg"
                alt="نمونه طراحی ۵"
                fill
                sizes="(max-width: 800px) 50vw, 275px"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="relative col-span-2 min-h-0 overflow-hidden rounded-[18px] bg-[var(--lilac)]">
              <Image
                className="object-cover"
                src="/images/g6.jpg"
                alt="نمونه طراحی ۶"
                fill
                sizes="(max-width: 800px) 100vw, 550px"
                loading="lazy"
                unoptimized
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
          <div className="mt-6 grid grid-cols-4 gap-4 max-[800px]:grid-cols-2">
            <div className="rounded-[18px] bg-white p-[18px]">
              <b className="block text-[1.8rem]">۱۲۰ هزار</b>آموزش هوش مصنوعی
            </div>
            <div className="rounded-[18px] bg-white p-[18px]">
              <b className="block text-[1.8rem]">۷۰ هزار</b>آموزش اینستاگرام
            </div>
            <div className="rounded-[18px] bg-white p-[18px]">
              <b className="block text-[1.8rem]">۲۷ هزار</b>پزشکی
            </div>
            <div className="rounded-[18px] bg-white p-[18px]">
              <b className="block text-[1.8rem]">۵ هزار</b>طلا و جواهر
            </div>
          </div>
        </section>

        <section
          className="grid scroll-mt-3 grid-cols-[240px_1fr] items-center gap-8 py-14 max-[800px]:grid-cols-1"
          id="about"
        >
          <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-[var(--peach)] min-[801px]:max-w-none">
            <Image
              className="object-cover"
              src="/images/me.jpg"
              alt="رضا دورقی"
              fill
              sizes="240px"
              unoptimized
            />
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
