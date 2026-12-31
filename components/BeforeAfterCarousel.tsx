"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Iphone } from "./ui/iphone";

export type BeforeAfterProject = {
  title: string;
  followers: string;
  theme: string;
  beforeImage: string;
  afterImage: string;
};

export type BeforeAfterLabels = {
  carouselLabel: string;
  slideDescription: string;
  slideRole: string;
  result: string;
  stageDescription: string;
  projectStageLabel: string;
  followers: string;
  before: string;
  after: string;
  previous: string;
  next: string;
  showProject: string;
  pause: string;
  resume: string;
  emptyImage: string;
};

const defaultLabels: BeforeAfterLabels = {
  carouselLabel: "نتایج پروژه‌ها",
  slideDescription: "پروژهٔ {current} از {total}: {title}",
  slideRole: "اسلاید",
  result: "نتیجهٔ ثبت‌شده",
  stageDescription: "نمای پیج در شروع و پایان همکاری",
  projectStageLabel: "صفحهٔ {project} در مرحلهٔ {stage}",
  followers: "افزایش دنبال‌کننده",
  before: "قبل",
  after: "بعد",
  previous: "نمایش پروژهٔ قبلی",
  next: "نمایش پروژهٔ بعدی",
  showProject: "نمایش پروژهٔ {title}",
  pause: "توقف نمایش خودکار",
  resume: "ادامهٔ نمایش خودکار",
  emptyImage: "تصویر پیج در مرحلهٔ «{stage}» هنوز قرار نگرفته.",
};

const slideDuration = 9000;

export default function BeforeAfterCarousel({
  projects,
  labels,
  direction = "rtl",
}: {
  projects: BeforeAfterProject[];
  labels?: Partial<BeforeAfterLabels>;
  direction?: "rtl" | "ltr";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isAdvancing = autoPlay && !isHovered && !hasFocus;
  const project = projects[activeIndex];
  const text = { ...defaultLabels, ...labels };

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (motionPreference.matches) setAutoPlay(false);

    const updateMotionPreference = (event: MediaQueryListEvent) => {
      setAutoPlay(!event.matches);
    };

    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!isAdvancing || projects.length < 2) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
    }, slideDuration);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isAdvancing, projects.length]);

  const moveTo = (offset: number) => {
    setActiveIndex(
      (index) => (index + offset + projects.length) % projects.length,
    );
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setHasFocus(false);
    }
  };

  return (
    <div
      className="mt-8"
      aria-label={text.carouselLabel}
      dir={direction}
      onBlur={handleBlur}
      onFocus={() => setHasFocus(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setAutoPlay(false)}
    >
      <div className="rounded-[30px] border border-[var(--line)] bg-[var(--peach)] p-2.5 shadow-[0_18px_44px_rgba(0,0,0,.2)] sm:p-4">
        <article
          aria-label={text.slideDescription.replace("{current}", String(activeIndex + 1)).replace("{total}", String(projects.length)).replace("{title}", project.title)}
          aria-roledescription={text.slideRole}
            className={`case-showcase-slide relative overflow-hidden rounded-[24px] border border-[var(--line)] p-4 sm:p-7 md:p-8 ${project.theme}`}
          key={project.title}
          role="group"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-1/3 size-72 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative mb-6 flex items-start justify-between gap-3 text-white sm:mb-8">
            <div className="min-w-0">
              <span className="mb-1 inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold sm:text-xs">
                {text.result}
              </span>
              <h3 className="text-lg font-black leading-8 sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs text-white/85 sm:text-sm">
                {text.stageDescription}
              </p>
            </div>
            <div className="shrink-0 rounded-[16px] border border-[var(--line)] bg-[var(--peach)] px-3 py-2 text-right text-[var(--ink)] shadow-sm sm:px-5 sm:py-3">
              <b className="block text-base font-black sm:text-xl">
                {project.followers}
              </b>
              <span className="text-[10px] text-[var(--mute)] sm:text-xs">
                {text.followers}
              </span>
            </div>
          </div>

          <div className="relative grid grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] items-center gap-3 sm:gap-5 md:gap-8 max-[700px]:grid-cols-1">
            <ProjectPage
              emptyImage={text.emptyImage}
              project={project.title}
              stage={text.before}
              src={project.beforeImage}
              text={text}
            />
            <div
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--peach)] text-2xl font-black text-[var(--accent-light)] shadow-[0_8px_20px_rgba(0,0,0,.22)] max-[700px]:mx-auto max-[700px]:-rotate-90"
            >
              ←
            </div>
            <ProjectPage
              emptyImage={text.emptyImage}
              project={project.title}
              stage={text.after}
              src={project.afterImage}
              text={text}
            />
          </div>
        </article>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1 sm:px-2">
        <div className="text-sm font-bold text-[var(--ink)]">
          <span className="text-[var(--accent-light)]">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span className="mx-1.5 text-[var(--mute)]">/</span>
          <span className="text-[var(--mute)]">
            {String(projects.length).padStart(2, "0")}
          </span>
          <span className="mr-2">{project.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label={text.previous}
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-xl font-bold text-[var(--ink)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--peach)] focus-visible:outline-3 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-2 motion-reduce:transition-none"
            onClick={() => moveTo(-1)}
            type="button"
          >
            →
          </button>

          <div className="flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--peach)] px-2.5 py-2">
            {projects.map((item, index) => (
              <button
                aria-label={text.showProject.replace("{title}", item.title)}
                aria-pressed={index === activeIndex}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-2 motion-reduce:transition-none ${index === activeIndex ? "w-7 bg-[var(--accent-light)]" : "w-2.5 bg-[var(--ink)]/25 hover:bg-[var(--ink)]/45"}`}
                key={item.title}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>

          <button
            aria-label={text.next}
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-xl font-bold text-[var(--ink)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--peach)] focus-visible:outline-3 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-2 motion-reduce:transition-none"
            onClick={() => moveTo(1)}
            type="button"
          >
            ←
          </button>

          <button
            aria-label={
              autoPlay ? text.pause : text.resume
            }
            aria-pressed={!autoPlay}
            className="grid size-10 place-items-center rounded-full bg-[linear-gradient(135deg,#7C4DFF_0%,#9B5CF6_100%)] text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-2 motion-reduce:transition-none"
            onClick={() => setAutoPlay((playing) => !playing)}
            type="button"
          >
            <span aria-hidden="true">{autoPlay ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-3 h-1 overflow-hidden rounded-full bg-[var(--line)]"
      >
        <div
          className="case-showcase-progress h-full rounded-full bg-[linear-gradient(90deg,#7C4DFF_0%,#9B5CF6_100%)]"
          key={`${activeIndex}-${isAdvancing}`}
          style={{ animationPlayState: isAdvancing ? "running" : "paused" }}
        />
      </div>
    </div>
  );
}

function ProjectPage({
  project,
  stage,
  src,
  emptyImage,
  text,
}: {
  project: string;
  stage: string;
  src: string;
  emptyImage: string;
  text: BeforeAfterLabels;
}) {
  return (
    <figure className="relative mx-auto w-full max-w-[330px]">
      <Iphone
        aria-label={text.projectStageLabel.replace("{project}", project).replace("{stage}", stage)}
        className="drop-shadow-[0_18px_28px_rgba(27,36,64,.28)]"
        role="img"
      >
        <div className="relative size-full bg-white">
          {src ? (
            <div className="absolute inset-x-0 bottom-0 top-16">
              <Image
                alt=""
                className="object-contain"
                fill
                sizes="(max-width: 700px) min(90vw, 330px), (max-width: 1100px) 38vw, 330px"
                src={src}
                unoptimized
              />
            </div>
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-white p-6 text-center text-sm font-semibold text-[#514B69]">
              {emptyImage.replace("{stage}", stage)}
            </div>
          )}
          <span className="absolute right-3 top-3 rounded-full bg-white px-4 py-1.5 text-sm font-black text-[#17133A] shadow-[0_4px_14px_rgba(27,36,64,.16)]">
            {stage}
          </span>
        </div>
      </Iphone>
    </figure>
  );
}
