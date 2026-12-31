import ResponsiveVideo from "./ResponsiveVideo";
import type { AIVideo } from "../lib/ai-videos";

export default function AIVideoSection({
  videos,
  title,
  description,
  emptyMessage,
  descriptions,
  headings,
}: {
  videos: AIVideo[];
  title: string;
  description: string;
  emptyMessage: string;
  descriptions: Record<string, string>;
  headings: Record<string, string>;
}) {
  return (
    <section className="scroll-mt-3 py-14" id="ai-videos">
      <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
        {title}
      </h2>
      <p className="max-w-[60ch] text-[var(--mute)]">{description}</p>
      {videos.length > 0 ? (
        <div className="portfolio-horizontal-scroll mt-6 grid grid-cols-4 gap-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:snap-mandatory max-[800px]:overflow-x-auto">
          {videos.map((video, index) => (
            <article
              className="flex min-w-0 flex-col items-center max-[800px]:w-[70%] max-[800px]:max-w-[220px] max-[800px]:flex-none max-[800px]:snap-start"
              key={video.src}
            >
              <div className="w-full max-w-[220px]">
                <ResponsiveVideo
                  className="bg-[var(--media-bg)]"
                  label={`${title} ${index + 1}`}
                  poster={video.poster}
                  src={video.src}
                />
                <h3 className="mt-3 w-full text-start text-base font-black leading-7">
                  {headings[video.filename.toLowerCase()] ?? video.filename}
                </h3>
                <p className="mt-3 w-full text-start text-sm leading-7 text-[var(--mute)]">
                  {descriptions[video.filename.toLowerCase()] ?? video.filename}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-[22px] border border-[var(--line)] bg-[var(--card)] px-5 py-6 text-[var(--mute)]">
          {emptyMessage}
        </p>
      )}
    </section>
  );
}
