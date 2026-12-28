import Image, { type StaticImageData } from "next/image";
import { reveal } from "@/lib/reveal";
import { Button } from "./Button";
import styles from "./ProductCard.module.css";

type Props = {
  name: string;
  text: string;
  href: string;
  image: StaticImageData;
  /** Illustrations keep their size; photos cover the panel. */
  illustration?: boolean;
  i?: number;
};

export function ProductCard({ name, text, href, image, illustration, i = 0 }: Props) {
  return (
    <article className={styles.card} {...reveal("up", i)}>
      <div className={styles.panel}>
        {illustration ? (
          <Image src={image} alt="" className="zoom" />
        ) : (
          <Image src={image} alt="" fill quality={85} sizes="(min-width: 960px) 30vw, 100vw" className={`zoom ${styles.photo}`} />
        )}
      </div>
      <h3 className="h3">{name}</h3>
      <p className="muted">{text}</p>
      <Button href={href} variant="text">
        View range<span className="sr-only">: {name}</span>
      </Button>
    </article>
  );
}
