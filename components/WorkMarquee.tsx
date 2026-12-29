import Image from "next/image";
import styles from "./WorkMarquee.module.css";

type WorkItem = { src: string; shape: "portrait" | "wide" };

const firstRow = [
  { src: "/data/images/v1.webp", shape: "portrait" },
  { src: "/data/images/g1.webp", shape: "wide" },
  { src: "/data/images/ai-after.webp", shape: "portrait" },
  { src: "/data/images/v2.webp", shape: "portrait" },
  { src: "/data/images/instagram-after.webp", shape: "portrait" },
  { src: "/data/images/v3.webp", shape: "portrait" },
] satisfies readonly WorkItem[];

const secondRow = [
  { src: "/data/images/medical-after.webp", shape: "portrait" },
  { src: "/data/images/v4.webp", shape: "portrait" },
  { src: "/data/images/jewelry-after.webp", shape: "portrait" },
  { src: "/data/images/ai-before.webp", shape: "portrait" },
  { src: "/data/images/g1.webp", shape: "wide" },
  { src: "/data/images/instagram-before.webp", shape: "portrait" },
] satisfies readonly WorkItem[];

function Sequence({ items }: { items: readonly WorkItem[] }) {
  return (
    <div className={styles.sequence}>
      {items.map((item, index) => (
        <div
          className={`${styles.tile} ${item.shape === "portrait" ? styles.portrait : styles.wide}`}
          key={`${item.src}-${index}`}
        >
          <Image alt="" fill sizes="(max-width: 800px) 25vw, 220px" src={item.src} unoptimized />
        </div>
      ))}
    </div>
  );
}

export default function WorkMarquee() {
  return (
    <div aria-hidden="true" className={styles.marquee}>
      <div className={`${styles.row} ${styles.left}`}>
        <div className={styles.track}>
          <Sequence items={firstRow} />
          <Sequence items={firstRow} />
        </div>
      </div>
      <div className={`${styles.row} ${styles.right}`}>
        <div className={styles.track}>
          <Sequence items={secondRow} />
          <Sequence items={secondRow} />
        </div>
      </div>
    </div>
  );
}
