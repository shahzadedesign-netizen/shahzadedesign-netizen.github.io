import styles from "./ResponsiveVideo.module.css";

export default function ResponsiveVideo({
  src,
  poster,
  label,
  orientation = "portrait",
  className = "",
}: {
  src: string;
  poster?: string;
  label: string;
  orientation?: "portrait" | "landscape";
  className?: string;
}) {
  const aspectClass = orientation === "portrait" ? "aspect-[9/16]" : "aspect-video";

  return (
    <video
      aria-label={label}
      className={`${styles.video} ${aspectClass} w-full rounded-[24px] ${className}`}
      controls
      playsInline
      poster={poster}
      preload="none"
      src={src}
    >
      {label}
    </video>
  );
}
