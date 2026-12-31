import Image from "next/image";

type FAQItem = {
  question: string;
  answer: string;
};

export type ReelsServicesCopy = {
  servicesTitle: string;
  servicesItems: readonly string[];
  servicesDescription: string;
  processTitle: string;
  processSteps: readonly string[];
  pricingTitle: string;
  pricingDescription: string;
};

export type ReelsFAQCopy = {
  faqTitle: string;
  faqItems: readonly FAQItem[];
};

export function ReelsServices({
  copy,
  direction,
}: {
  copy: ReelsServicesCopy;
  direction: "rtl" | "ltr";
}) {
  const processImages = [
    "01-goal-chat.jpg",
    "02-script.jpg",
    "03-raw-footage.jpg",
    "04-editing.jpg",
    "05-revisions-delivery.jpg",
  ];

  return (
    <>
      <section className="scroll-mt-3 py-8 sm:py-10" id="services">
        <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
          {copy.servicesTitle}
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {copy.servicesItems.map((service) => (
            <li
              className="rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm font-semibold leading-6 sm:text-base"
              key={service}
            >
              {service}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[75ch] leading-8 text-[var(--mute)]">
          {copy.servicesDescription}
        </p>
      </section>

      <section className="scroll-mt-3 py-8 sm:py-10" id="order-process">
        <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
          {copy.processTitle}
        </h2>
        <ol className="portfolio-horizontal-scroll mt-5 grid grid-cols-5 gap-x-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:snap-mandatory max-[800px]:overflow-x-auto max-[800px]:pb-2">
          {copy.processSteps.map((step, index) => (
            <li className="min-w-0 max-[800px]:w-[78%] max-[800px]:max-w-[320px] max-[800px]:flex-none max-[800px]:snap-start" key={step}>
              <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[14px] bg-[var(--media-bg)]">
                <Image
                  alt=""
                  aria-hidden="true"
                  className="object-fill"
                  fill
                  sizes="(max-width: 800px) 50vw, 20vw"
                  src={`/data/order-process/${processImages[index]}`}
                  unoptimized
                />
              </div>
              <h3 className="mt-2 text-start text-sm font-semibold leading-6 sm:text-base" dir={direction}>
                <span className="inline-flex items-start gap-1.5">
                  <span className="inline-flex items-start gap-px">
                    <span>{index + 1}</span>
                    <span aria-hidden="true">.</span>
                  </span>
                  <span>{step}</span>
                </span>
              </h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="scroll-mt-3 py-8 sm:py-10" id="pricing">
        <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
          {copy.pricingTitle}
        </h2>
        <p className="max-w-[75ch] leading-8 text-[var(--mute)]">
          {copy.pricingDescription}
        </p>
      </section>
    </>
  );
}

export function ReelsFAQ({ copy }: { copy: ReelsFAQCopy }) {
  return (
    <section className="scroll-mt-3 py-10 sm:py-12" id="faq">
      <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
        {copy.faqTitle}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {copy.faqItems.map((item) => (
          <article
            className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-5"
            key={item.question}
          >
            <h3 className="mb-2 text-lg font-black leading-8">{item.question}</h3>
            <p className="leading-7 text-[var(--mute)]">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
