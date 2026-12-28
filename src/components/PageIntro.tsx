import type { CSSProperties, ReactNode } from "react";
import { reveal } from "@/lib/reveal";
import styles from "./PageIntro.module.css";

type Props = {
  title: string;
  lead: string;
  /** Shorter lead used by the mobile frames. */
  leadMobile?: string;
  titleWidth?: number;
  leadWidth?: number;
  /** Desktop top and bottom padding. */
  pad?: [number, number];
  action?: ReactNode;
  photo?: ReactNode;
};

export function PageIntro({ title, lead, leadMobile, titleWidth = 620, leadWidth = 540, pad = [88, 88], action, photo }: Props) {
  const vars = {
    "--title-w": `${titleWidth}px`,
    "--lead-w": `${leadWidth}px`,
    "--pt": `${pad[0]}px`,
    "--pb": `${pad[1]}px`,
  } as CSSProperties;
  return (
    <section className="mist">
      <div className={`wrap ${styles.inner}`} style={vars}>
        <div className={styles.copy}>
          <h1 className={`display-l ${styles.title}`} {...reveal()}>
            {title}
          </h1>
          <div className={`lead muted ${styles.lead}`} {...reveal("up", 1)}>
            <p className={leadMobile && "only-desktop"}>{lead}</p>
            {leadMobile && <p className="only-mobile">{leadMobile}</p>}
          </div>
          {action}
        </div>
        {photo}
      </div>
    </section>
  );
}
