import { reveal } from "@/lib/reveal";
import styles from "./PointList.module.css";

export type Point = { title: string; text: string; textMobile?: string; desktopOnly?: boolean };

/** Ruled list of a green heading with a line of text under it. */
export function PointList({ items, className = "" }: { items: Point[]; className?: string }) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {items.map(({ title, text, textMobile, desktopOnly }, i) => (
        <li key={title} className={desktopOnly ? "only-desktop" : undefined} {...reveal("up", i)}>
          <h3 className="h4 accent">{title}</h3>
          <p className={`muted ${textMobile ? "only-desktop" : ""}`}>{text}</p>
          {textMobile && <p className="muted only-mobile">{textMobile}</p>}
        </li>
      ))}
    </ul>
  );
}
