import Image from "next/image";
import Link from "next/link";
import deeper from "@/assets/arrow-deeper.svg";
import green from "@/assets/arrow-green.svg";
import lime from "@/assets/arrow-lime.svg";
import white from "@/assets/arrow-white.svg";
import styles from "./Button.module.css";

const arrows = { primary: deeper, secondary: green, text: green, dark: white, lime };

type Props = {
  children: React.ReactNode;
  variant?: keyof typeof arrows;
  /** Full width on mobile, as in the stacked mobile actions. */
  block?: boolean;
  className?: string;
  onClick?: () => void;
} & ({ href: string; type?: never } | { href?: never; type: "submit" | "button" });

export function Button({ children, variant = "primary", block, className, href, type, onClick }: Props) {
  const cls = [styles.button, styles[variant], block && styles.block, className].filter(Boolean).join(" ");
  const content = (
    <>
      <span>{children}</span>
      <Image src={arrows[variant]} alt="" className={styles.arrow} />
    </>
  );
  return href ? (
    <Link href={href} className={cls} onClick={onClick}>
      {content}
    </Link>
  ) : (
    <button type={type} className={cls} onClick={onClick}>
      {content}
    </button>
  );
}
