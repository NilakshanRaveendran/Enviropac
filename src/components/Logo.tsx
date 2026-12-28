import Image from "next/image";
import colour from "@/assets/logo.png";
import mask from "@/assets/logo-mask.png";
import styles from "./Logo.module.css";

export function Logo({ white, large }: { white?: boolean; /** Desktop size at every width. */ large?: boolean }) {
  return white ? (
    <span
      className={`${styles.logo} ${large ? styles.large : ""}`}
      role="img"
      aria-label="EnviroPac"
      style={{ backgroundColor: "#fff", maskImage: `url(${mask.src})` }}
    />
  ) : (
    <Image src={colour} alt="EnviroPac" className={styles.logo} sizes="214px" loading="eager" />
  );
}
