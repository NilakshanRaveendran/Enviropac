import Image from "next/image";
import Link from "next/link";
import film from "@/assets/photo-film.jpg";
import wordmark from "@/assets/wordmark-mask.png";
import { homeRanges, rangeHref } from "@/lib/products";
import { reveal } from "@/lib/reveal";
import { site } from "@/lib/site";
import { ArrowLink } from "./ArrowLink";
import styles from "./Footer.module.css";
import { Logo } from "./Logo";
import { SectionTag } from "./SectionTag";

const company = [
  { href: "/who-we-are", label: "Who we are" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/request-a-sample", label: "Request a sample" },
];

/** A photo call to action that fades into the links. */
export function Footer() {
  return (
    <footer className={`on-dark ${styles.footer}`}>
      <div className={styles.band}>
        <Image src={film} alt="" fill quality={85} sizes="100vw" className={styles.photo} />
        <div className={`wrap ${styles.cta}`}>
          <div {...reveal()}>
            <SectionTag white>Get started</SectionTag>
          </div>
          <h2 className={`light-h2 ${styles.title}`} {...reveal("up", 1)}>
            Tell us what you pack. We will send samples that fit.
          </h2>
          <div {...reveal("up", 2)}>
            <ArrowLink href="/request-a-sample" size="medium">
              Request a sample
            </ArrowLink>
          </div>
        </div>
      </div>

      <div className={`wrap ${styles.cols}`}>
        <div className={styles.brand} {...reveal()}>
          <Link href="/" aria-label="EnviroPac home" className={styles.logo}>
            <Logo white />
          </Link>
          <p className="small muted">Film, garbage, compostable, food, retail and medical bags.</p>
        </div>
        <nav className={styles.col} aria-label="Products" {...reveal("up", 1)}>
          <h2 className="light-item">Products</h2>
          {homeRanges.map(({ slug, name }) => (
            <Link key={slug} href={rangeHref(slug)} className="small muted">
              {name}
            </Link>
          ))}
        </nav>
        <nav className={styles.col} aria-label="Company" {...reveal("up", 2)}>
          <h2 className="light-item">Company</h2>
          {company.map(({ href, label }) => (
            <Link key={href} href={href} className="small muted">
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.col} {...reveal("up", 3)}>
          <h2 className="light-item">Contact</h2>
          {[site.phone, site.email, site.street, site.cityShort].map((line) => (
            <p key={line} className="small muted">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="wrap" aria-hidden>
        <div className={styles.wordmark} style={{ maskImage: `url(${wordmark.src})` }} />
      </div>

      <div className={`wrap small muted ${styles.legal}`}>
        <p>© EnviroPac Inc. All rights reserved.</p>
        {/* These pages do not exist yet; turn them into links once they do. */}
        <p>Privacy&nbsp; &nbsp;·&nbsp; &nbsp;Terms&nbsp; &nbsp;·&nbsp; &nbsp;Accessibility</p>
      </div>
    </footer>
  );
}
