import Image from "next/image";
import mark from "@/assets/mark.png";
import mask from "@/assets/mark-mask.png";
import styles from "./SectionTag.module.css";

/** Small label with the EnviroPac mark that sits above a section heading. */
export function SectionTag({ children, white }: { children: React.ReactNode; white?: boolean }) {
  return (
    <p className={`${styles.tag} ${white ? "" : "muted"}`}>
      {white ? (
        <span className={styles.mark} style={{ backgroundColor: "#fff", maskImage: `url(${mask.src})` }} />
      ) : (
        <Image src={mark} alt="" sizes="24px" className={styles.mark} />
      )}
      {children}
    </p>
  );
}
