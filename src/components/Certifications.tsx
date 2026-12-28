import { reveal } from "@/lib/reveal";
import styles from "./Certifications.module.css";

type Props = {
  title?: string;
  /** Home uses the smaller H3 heading on desktop. */
  small?: boolean;
  note?: string;
};

export function Certifications({ title = "Certifications", small, note }: Props) {
  return (
    <section className={`${styles.section} ${small ? styles.small : ""}`}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head} {...reveal()}>
          <h2 className={`h2 ${styles.title}`}>
            {title === "Certifications" ? (
              title
            ) : (
              <>
                <span className="only-desktop">{title}</span>
                <span className="only-mobile">Certifications</span>
              </>
            )}
          </h2>
          {note && <p className="muted only-desktop">{note}</p>}
        </div>
        {/* Swap these boxes for the real certification logos. */}
        <ul className={styles.grid}>
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="small muted" {...reveal("up", i)}>
              <span className="only-desktop">[Certification logo]</span>
              <span className="only-mobile">[Certification]</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
