import type { Metadata } from "next";
import BlogFrame from "../../../../components/BlogFrame";
import JsonLd from "../../../../components/JsonLd";
import { socialImage } from "../../../../lib/social-metadata";
import { articleStructuredData, breadcrumbStructuredData } from "../../../../lib/structured-data";

const articleHeadline = "چطور فرمت مناسب ریلز را برای کسب‌وکار انتخاب کنیم؟";
const articleDescription = "با توجه به هدف محتوا، بین آموزش با حضور متخصص، موشن‌گرافیک، روایت بلاگری و ویدیوی جذب مشتری انتخاب کنید.";

export const metadata: Metadata = {
  title: "چطور فرمت مناسب ریلز را انتخاب کنیم؟ | رضا دورقی",
  description:
    "با توجه به هدف محتوا، بین آموزش با حضور متخصص، موشن‌گرافیک، روایت بلاگری و ویدیوی جذب مشتری انتخاب کنید.",
  alternates: {
    canonical: "/blog/choosing-reels/",
    languages: {
      fa: "/blog/choosing-reels/",
      en: "/en/blog/choosing-reels/",
      ar: "/ar/blog/choosing-reels/",
    },
  },
  openGraph: {
    type: "article",
    title: "چطور فرمت مناسب ریلز را برای کسب‌وکار انتخاب کنیم؟",
    description:
      "راهنمای انتخاب قالب ویدیویی بر اساس پیام، مخاطب و هدف کسب‌وکار.",
    url: "/blog/choosing-reels/",
    images: [socialImage],
  },
};

export default function ChoosingReelsArticle() {
  return (
    <BlogFrame path="/blog/choosing-reels">
      <article className="pt-6">
        <JsonLd data={articleStructuredData({
          headline: articleHeadline,
          description: articleDescription,
          url: "https://shahzadedesign-netizen.github.io/blog/choosing-reels/",
          language: "fa",
        })} />
        <JsonLd data={breadcrumbStructuredData([
          { name: "خانه", path: "/" },
          { name: "مطالب کاربردی", path: "/blog/" },
          { name: articleHeadline, path: "/blog/choosing-reels/" },
        ])} />
        <p className="mb-2 font-semibold text-[var(--blue)]">راهنمای ریلز</p>
        <h1 className="mb-4 text-3xl font-black leading-[1.5] sm:text-4xl">
          {articleHeadline}
        </h1>
        <p className="mb-8 max-w-[70ch] text-lg text-[var(--mute)]">
          قبل از تدوین، مشخص کنید مخاطب بعد از دیدن ویدیو باید چه چیزی بفهمد یا
          چه کاری انجام دهد. بعد قالبی را انتخاب کنید که همان پیام را طبیعی و
          روشن منتقل کند.
        </p>

        <div className="space-y-7 leading-8">
          <section>
            <h2 className="mb-2 text-2xl font-black">۱. آموزش یا معرفی با حضور متخصص</h2>
            <p>
              وقتی موضوع به توضیح و اعتماد نیاز دارد، حضور متخصص روبه‌روی دوربین
              کمک می‌کند نکته یا ابزار تازه مستقیم معرفی شود. بهتر است ویدیو با
              یک مسئلهٔ آشنا شروع شود و در پایان یک آموزش کوتاه یا قدم بعدی به
              مخاطب بدهد.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-black">۲. موشن‌گرافیک برای پیام پرتحرک</h2>
            <p>
              اگر قرار است چند نکته، تصویر یا ویژگی محصول سریع پشت سر هم دیده
              شود، گرافیک و موشن می‌توانند ریتم و انرژی ویدیو را بیشتر کنند. هر
              حرکت باید به فهم پیام کمک کند؛ شلوغیِ صرف جای پیام واضح را نمی‌گیرد.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-black">۳. روایت بلاگری برای ارتباط روزمره</h2>
            <p>
              برای محتوای عمومی‌تر، یک سناریوی کوتاه و اجرای طبیعی می‌تواند
              موضوع را شبیه تجربه‌ای روزمره نشان دهد. طنز، موقعیت اجتماعی یا یک
              داستان ساده، هرکدام باید با مخاطب همان پیج جور باشد.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-black">۴. ویدیوی هدفمند برای جذب مشتری</h2>
            <p>
              وقتی هدف تماس یا خرید است، از ابتدا مسئلهٔ مشتری و پیشنهاد کسب‌وکار
              را روشن کنید. سناریو، گرافیک و اجرا باید به یک دعوت مشخص ختم شوند؛
              مثلاً دیدن جزئیات، پیام‌دادن یا ثبت درخواست.
            </p>
          </section>

          <section className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6">
            <h2 className="mb-2 text-2xl font-black">یک انتخاب ساده</h2>
            <p>
              هدف محتوا را در یک جمله بنویسید، مخاطب اصلی را مشخص کنید و بعد
              قالبی را برگزینید که این دو را بهتر به هم وصل می‌کند. نمونه‌های
              اجرای این قالب‌ها را در بخش تدوین ویدیو ببینید.
            </p>
            <a
              className="mt-4 inline-block font-semibold text-[var(--blue)] underline underline-offset-4"
              href="/#videos"
            >
              نمونه کار تدوین ریلز
            </a>
          </section>
        </div>

        <p className="mt-8 rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6">
          برای انتخاب فرمت و تدوین ویدیوی پیجتان،
          <a className="mx-1 font-bold text-[var(--blue)] underline underline-offset-4" href="/#contact">
            دربارهٔ پروژه پیام بدهید
          </a>
          .
        </p>
      </article>
    </BlogFrame>
  );
}
