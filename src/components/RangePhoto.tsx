import Image from "next/image";
import type { HomeRange } from "@/lib/products";
import styles from "./RangePhoto.module.css";

/** Range photo in the brand leaf shape, zoomed in where the design crops it. `width` is its size on desktop. */
export function RangePhoto({ range: { photo, crop }, width, className = "" }: { range: HomeRange; width: number; className?: string }) {
  const [left, top, w, h] = crop ?? [0, 0, 100, 100];
  return (
    <span className={`${styles.frame} ${className}`}>
      <span style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, height: `${h}%` }}>
        <Image src={photo} alt="" fill quality={85} sizes={`(min-width: 960px) ${(width * w) / 100}px, ${w}vw`} className="zoom" />
      </span>
    </span>
  );
}
