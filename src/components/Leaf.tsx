import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { reveal } from "@/lib/reveal";
import styles from "./Leaf.module.css";

type Props = {
  src: StaticImageData;
  srcMobile?: StaticImageData;
  alt: string;
  /** Desktop box and large corner radius, in design pixels. */
  w: number;
  h: number;
  r: number;
  /** Mobile height and radius. */
  hm?: number;
  rm?: number;
  from?: Parameters<typeof reveal>[0];
  preload?: boolean;
  className?: string;
};

/** Photo in the brand's leaf shape: two large corners, two tight ones. */
export function Leaf({ src, srcMobile, alt, w, h, r, hm = 300, rm = 100, from = "scale", preload, className }: Props) {
  const { style, ...rest } = reveal(from);
  const image = {
    alt,
    fill: true,
    quality: 85,
    placeholder: "blur" as const,
    sizes: `(min-width: 1440px) ${w}px, (min-width: 960px) ${Math.round((w / 1440) * 100)}vw, 100vw`,
  };
  return (
    <div
      {...rest}
      className={[styles.leaf, className].filter(Boolean).join(" ")}
      style={{ ...style, "--w": `${w}px`, "--ratio": `${w} / ${h}`, "--r": `${r}px`, "--hm": `${hm}px`, "--rm": `${rm}px` } as CSSProperties}
    >
      <Image {...image} src={src} alt={alt} preload={preload} className={`zoom ${styles.img} ${srcMobile ? "only-desktop" : ""}`} />
      {srcMobile && <Image {...image} src={srcMobile} alt="Tied black garbage bag" className={`zoom ${styles.img} only-mobile`} />}
    </div>
  );
}
