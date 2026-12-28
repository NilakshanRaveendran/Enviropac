import Image from "next/image";
import Link from "next/link";
import deep from "@/assets/up-deep.svg";
import deeper from "@/assets/up-deeper.svg";
import green from "@/assets/up-green.svg";
import white from "@/assets/up-white.svg";
import styles from "./ArrowLink.module.css";

const arrows = { primary: deeper, outline: deep, white: deep, soft: green, deep: white, deeper: white };

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof arrows;
  size?: "small" | "medium" | "large";
  className?: string;
  onClick?: () => void;
};

/** Button-style link with the diagonal arrow used on the home page. */
export function ArrowLink({ href, children, variant = "primary", size = "small", className = "", onClick }: Props) {
  return (
    <Link href={href} className={`${styles.link} ${styles[variant]} ${styles[size]} ${className}`} onClick={onClick}>
      <span>{children}</span>
      <Image src={arrows[variant]} alt="" className={styles.arrow} />
    </Link>
  );
}
