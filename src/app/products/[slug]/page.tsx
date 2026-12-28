import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import garbageCard from "@/assets/illus-garbage-card.svg";
import { Button } from "@/components/Button";
import { Leaf } from "@/components/Leaf";
import { ProductCard } from "@/components/ProductCard";
import { allRanges, type Range, rangeHref, ranges } from "@/lib/products";
import { reveal } from "@/lib/reveal";
import styles from "./detail.module.css";

/** Full content exists in the design for the compostable range only. */
const details: Record<
  string,
  {
    lead: string;
    points: [string, string][];
    sizes: { name: string; size: string; mil: string; use: string }[];
    choose: string[];
    avoid: string[];
  }
> = {
  "compostable-bags-and-film": {
    lead: "Strong enough for wet food scraps, and made to break down in a composting facility along with them.",
    points: [
      ["Film", "Compostable resin"],
      ["Format", "Loose bags, rolls or film"],
      ["Colour", "Green tint, custom on request"],
      ["Print", "Sorting marks or your own logo"],
    ],
    sizes: [
      { name: "Kitchen caddy", size: "17 × 17 in", mil: "0.7 mil", use: "Homes, staff kitchens" },
      { name: "Tall kitchen", size: "24 × 32 in", mil: "0.8 mil", use: "Cafés, offices" },
      { name: "Cart liner", size: "35 × 50 in", mil: "1.0 mil", use: "Restaurants, schools" },
      { name: "Large cart liner", size: "42 × 48 in", mil: "1.0 mil", use: "Institutions, events" },
    ],
    choose: [
      "You collect food scraps separately",
      "Your hauler or city accepts compostable bags",
      "You want one bag from kitchen to compost pile",
    ],
    avoid: [
      "The bag is going to landfill or recycling",
      "You need long storage in heat or sunlight",
      "Loads are sharp or very heavy",
    ],
  },
};

const relatedText: Record<string, string> = {
  "retail-packaging": "Carrier bags and custom printed packaging.",
  "film-solutions": "Rolls, tubing and sheeting for your own line.",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return allRanges.map(({ slug }) => ({ slug }));
}

async function getRange(params: Promise<{ slug: string }>): Promise<Range> {
  const { slug } = await params;
  return allRanges.find((range) => range.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const range = await getRange(params);
  return { title: range.name, description: details[range.slug]?.lead ?? range.summary };
}

export default async function RangeDetail({ params }: PageProps<"/products/[slug]">) {
  const range = await getRange(params);
  const detail = details[range.slug];
  const photo = range.photoMobile ?? range.photo;
  const alt = range.photoMobile ? "Tied black garbage bag" : range.alt;

  return (
    <>
      <section className="mist">
        <div className={`wrap ${styles.intro}`}>
          <nav className={`small muted ${styles.crumbs}`} aria-label="Breadcrumb" {...reveal()}>
            <ol>
              <li>
                <Link href="/products">Products</Link>
              </li>
              <li aria-current="page">{range.name}</li>
            </ol>
          </nav>
          <h1 className={`display-l ${styles.title}`} {...reveal("up", 1)}>
            {range.name}
          </h1>
          <Leaf src={photo} alt={alt} w={600} h={560} r={200} hm={320} preload className={styles.photo} />
          <p className={`lead muted ${styles.lead}`} {...reveal("up", 2)}>
            {detail?.lead ?? range.summary}
          </p>
          <div className={styles.actions} {...reveal("up", 3)}>
            <Button href={`/request-a-sample?range=${range.slug}`} block>
              Request a sample
            </Button>
            <Button href="/contact" variant="secondary" block>
              Get a quote
            </Button>
          </div>
        </div>
      </section>

      {detail ? (
        <>
          <dl className={`wrap only-desktop ${styles.points}`}>
            {detail.points.map(([term, value], i) => (
              <div key={term} {...reveal("up", i)}>
                <dt className="h4 accent">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <section className={`wrap ${styles.sizes}`}>
            <div className={styles.head} {...reveal()}>
              <h2 className="h2">Common sizes</h2>
              <p className="muted only-desktop">Need another size? We make to order.</p>
            </div>
            <div className={styles.table} {...reveal("up", 1)}>
              <table className="only-desktop">
                <thead>
                  <tr className="label">
                    <th scope="col">Product</th>
                    <th scope="col">Size</th>
                    <th scope="col">Thickness</th>
                    <th scope="col">Typical use</th>
                  </tr>
                </thead>
                <tbody>
                  {detail.sizes.map(({ name, size, mil, use }) => (
                    <tr key={name}>
                      <th scope="row" className="h4">
                        {name}
                      </th>
                      <td>{size}</td>
                      <td>{mil}</td>
                      <td className="muted">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className={`only-mobile ${styles.sizeList}`}>
                {detail.sizes.map(({ name, size, mil, use }) => (
                  <li key={name}>
                    <p>
                      <span className="h4">{name}</span>
                      <span className="label accent">{size}</span>
                    </p>
                    <p className="small muted">
                      {mil}&nbsp; · &nbsp;{use}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div {...reveal()}>
              {/* No spec sheet file exists yet, so this asks for one. Point it at the PDF once ready. */}
              <Button href="/contact?reason=spec-sheet" variant="text">
                Download spec sheet
              </Button>
            </div>
          </section>

          <section className={`wrap ${styles.fit}`} aria-label="Is this range a good fit?">
            <div className={`on-dark ${styles.yes}`} {...reveal("left")}>
              <h2 className="h3">Choose these when</h2>
              <ul>
                {detail.choose.map((line) => (
                  <li key={line} className="muted">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.no} {...reveal("right", 1)}>
              <h2 className="h3">Choose something else when</h2>
              <ul>
                {detail.avoid.map((line) => (
                  <li key={line} className="muted">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : (
        <dl className={`wrap ${styles.points} ${styles.items}`}>
          {range.items.map(({ name, use }, i) => (
            <div key={name} {...reveal("up", i)}>
              <dt className="h4 accent">{name}</dt>
              {use && <dd>{use}</dd>}
            </div>
          ))}
        </dl>
      )}

      <section className={`mist only-desktop`}>
        <div className={`wrap ${styles.related}`}>
          <h2 className="h2" {...reveal()}>
            Other ranges
          </h2>
          <div className={styles.cards}>
            {ranges
              .filter(({ slug }) => slug !== range.slug)
              .slice(0, 3)
              .map((other, i) => (
                <ProductCard
                  key={other.slug}
                  i={i}
                  name={other.name}
                  text={relatedText[other.slug] ?? other.card}
                  href={rangeHref(other.slug)}
                  image={other.slug === "garbage-bags" ? garbageCard : other.photo}
                  illustration={other.slug === "garbage-bags"}
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
