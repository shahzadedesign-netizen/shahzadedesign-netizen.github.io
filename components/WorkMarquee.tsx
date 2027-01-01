import Image from "next/image";
import { getCollectionImages, type CollectionImage } from "../lib/collection-images";
import styles from "./WorkMarquee.module.css";

type WorkItem = Pick<CollectionImage, "src" | "shape">;

const fallbackFirstRow = [
  { src: "/data/images/v1.webp", shape: "portrait" },
  { src: "/data/images/g1-optimized.webp", shape: "wide" },
  { src: "/data/images/ai-after.webp", shape: "portrait" },
  { src: "/data/images/v2.webp", shape: "portrait" },
  { src: "/data/images/instagram-after-optimized.webp", shape: "portrait" },
  { src: "/data/images/v3.webp", shape: "portrait" },
] satisfies readonly WorkItem[];

const fallbackSecondRow = [
  { src: "/data/images/medical-after.webp", shape: "portrait" },
  { src: "/data/images/v4.webp", shape: "portrait" },
  { src: "/data/images/jewelry-after.webp", shape: "portrait" },
  { src: "/data/images/ai-before.webp", shape: "portrait" },
  { src: "/data/images/g1-optimized.webp", shape: "wide" },
  { src: "/data/images/instagram-before.webp", shape: "portrait" },
] satisfies readonly WorkItem[];

function getMarqueeRows(): [readonly WorkItem[], readonly WorkItem[]] {
  const collectionItems = getCollectionImages().map(({ src, shape }) => ({ src, shape }));
  if (collectionItems.length === 0) return [fallbackFirstRow, fallbackSecondRow];

  const firstRow = collectionItems.filter((_, index) => index % 2 === 0);
  const secondRow = collectionItems.filter((_, index) => index % 2 === 1);

  return [firstRow, secondRow.length > 0 ? secondRow : firstRow];
}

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
  const [firstRow, secondRow] = getMarqueeRows();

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
