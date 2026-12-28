import Image from "next/image";
import Link from "next/link";
import garbage from "@/assets/photo-garbage.jpg";
import pellets from "@/assets/photo-pellets.jpg";
import printing from "@/assets/photo-printing.jpg";
import retail from "@/assets/photo-retail.jpg";
import arrow from "@/assets/up-green18.svg";
import { ArrowLink } from "@/components/ArrowLink";
import { RangePhoto } from "@/components/RangePhoto";
import { SectionTag } from "@/components/SectionTag";
import { homeRanges, rangeHref } from "@/lib/products";
import { ConvertArt, ExtrudeArt, PrintArt } from "@/components/StepArt";
import { reveal } from "@/lib/reveal";
import styles from "./home.module.css";

const facts = [
  { value: "6", title: "Product ranges", text: "Film, garbage, compostable, food, retail and medical" },
  { value: "3", title: "Steps, one supplier", text: "Extrude, print and convert" },
  { value: "5", title: "Ways to customise", text: "Size, thickness, colour, print and label" },
  // Placeholder from the design: replace the value and the text before launch.
  { value: "[Year]", title: "Making film since", text: "Add the year EnviroPac was founded" },
];

const customers = ["Cleaning suppliers", "Food companies", "Shops", "Factories", "Clinics", "Distributors"];

const steps = [
  {
    title: "Extrude",
    Art: ExtrudeArt,
    text: "Pellets are melted and blown into film. This sets thickness, width and strength.",
  },
  {
    title: "Print",
    Art: PrintArt,
    text: "Your logo, instructions or sorting marks go on before the film is cut.",
  },
  {
    title: "Convert",
    Art: ConvertArt,
    text: "Film is sealed, cut and packed as loose bags, rolls or sheets.",
  },
];

const spec = [
  ["Size", "Any width and length, by request"],
  ["Thickness", "Matched to your load"],
  ["Colour", "Clear, black, white or your colour"],
  ["Print", "Logos, instructions, sorting marks"],
  ["Label", "Your brand or ours"],
  ["Packing", "Loose, on a roll, or cased"],
];

const materials = [
  {
    name: "Recycled content",
    text: "Film made with plastic that has already been used once.",
    best: "Best for garbage bags and liners",
  },
  {
    name: "Compostable",
    text: "Film that breaks down in a composting facility, food scraps and all.",
    best: "Best for organic waste programs",
  },
  {
    name: "Lighter film",
    text: "Less plastic per bag, matched to the weight you carry.",
    best: "Best for high-volume, light loads",
  },
];

const cardSizes = "(min-width: 1160px) 335px, (min-width: 640px) 50vw, 100vw";

function Heading({ tag, title, children }: { tag: string; title: string; children: React.ReactNode }) {
  return (
    <div className={styles.heading}>
      <div {...reveal()}>
        <SectionTag>{tag}</SectionTag>
        <h2 className="light-h2">{title}</h2>
      </div>
      <div {...reveal("up", 1)}>{children}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.headline}>
          <p className="eyebrow accent" {...reveal()}>
            Film and bag manufacturer
          </p>
          <h1 className={styles.title} {...reveal("up", 1)}>
            Plastic bags and film, <br />
            made to your size
          </h1>
          <div className={styles.actions} {...reveal("up", 2)}>
            <ArrowLink href="/contact?reason=quote" size="large">
              Get a quote
            </ArrowLink>
            <ArrowLink href="/products" variant="outline" size="large">
              See all products
            </ArrowLink>
          </div>
        </div>

        <div className={styles.cards}>
          <div className={`on-dark ${styles.card} ${styles.who}`} {...reveal("scale", 1)}>
            <Image
              src={retail}
              alt="Shopper carrying a green reusable bag in a produce aisle"
              fill
              preload
              quality={85}
              sizes={cardSizes}
              className="zoom"
            />
            <p className="light-title">
              Bags for shops, kitchens, clinics, factories and the distributors who supply them.
            </p>
          </div>

          <div className={`on-dark ${styles.card} ${styles.pack}`} {...reveal("scale", 2)}>
            <h2 className="light-title">What do you need to pack?</h2>
            <ul>
              {homeRanges.map(({ slug, name }) => (
                <li key={slug}>
                  <Link href={rangeHref(slug)} className="light-item">
                    {name}
                    <Image src={arrow} alt="" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.card} ${styles.made}`} {...reveal("scale", 3)}>
            <Image src={printing} alt="Row of printing presses" fill quality={85} sizes={cardSizes} className="zoom" />
            <ArrowLink href="#how-it-is-made" variant="white">
              See how it is made
            </ArrowLink>
          </div>

          <div className={`on-dark ${styles.card} ${styles.order}`} {...reveal("scale", 4)}>
            <Image src={garbage} alt="" fill quality={85} sizes="(min-width: 640px) 700px, 150vw" className="zoom" />
            <h2 className="light-title">Made to your spec, with your name on it.</h2>
            <ul className="label">
              {["Size", "Thickness", "Colour", "Print", "Private label"].map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mist">
        <div className={`wrap ${styles.short}`}>
          <div className={styles.shortPhoto} {...reveal("left")}>
            <Image
              src={pellets}
              alt="Shredded recycled plastic held in an open hand"
              fill
              quality={85}
              sizes="(min-width: 1160px) 560px, 100vw"
              className="zoom"
            />
          </div>
          <div className={styles.shortCopy}>
            <div {...reveal()}>
              <SectionTag>EnviroPac in short</SectionTag>
              <h2 className={styles.statement}>
                We turn plastic pellets into film, then turn that film into the bags your business uses every day.
              </h2>
            </div>
            <ul className={styles.facts}>
              {facts.map(({ value, title, text }, i) => (
                <li key={title} {...reveal("up", i)}>
                  <p className={styles.number}>{value}</p>
                  <div>
                    <h3 className="light-item">{title}</h3>
                    <p className="small muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.madeFor} {...reveal()}>
            <p className="small muted">Made for</p>
            <ul className="light-item">
              {customers.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.ranges}`}>
        <Heading tag="What we make" title="Six ranges. One place to order.">
          <ArrowLink href="/products" variant="soft">
            All products
          </ArrowLink>
        </Heading>
        <ul className={styles.rangeGrid}>
          {homeRanges.map((range, i) => {
            const { slug, name, text, items } = range;
            return (
              <li key={slug} {...reveal("up", i % 3)}>
                <RangePhoto range={range} width={384} />
                <div className={styles.rangeName}>
                  <h3 className="light-title">{name}</h3>
                  <span className="small muted" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <p className={`muted ${styles.rangeText}`}>{text}</p>
                <ul className={`label ${styles.rangeItems}`}>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ArrowLink href={rangeHref(slug)} variant="soft">
                  View range<span className="sr-only">: {name}</span>
                </ArrowLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="how-it-is-made" className="mist" tabIndex={-1}>
        <div className={`wrap ${styles.how}`}>
          <Heading tag="How it is made" title="From pellet to finished bag">
            <ArrowLink href="/capabilities" variant="soft">
              See capabilities
            </ArrowLink>
          </Heading>
          <ol className={styles.steps}>
            {steps.map(({ title, Art, text }, i) => (
              <li key={title} {...reveal("up", i * 1.5)}>
                <div className={styles.stepArt}>
                  <Art />
                </div>
                <h3 className="light-title">{title}</h3>
                <p className="small muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.custom}>
        <Image src={printing} alt="" fill quality={85} sizes="(min-width: 960px) 100vw, 300vw" className={styles.customPhoto} />
        <div className="wrap">
          <div className={styles.customCard} {...reveal("scale")}>
            <div className={styles.customCopy}>
              <div>
                <SectionTag>Custom orders</SectionTag>
                <h2 className="light-h2">
                  Your size, your print, <br />
                  your label
                </h2>
                <p className="muted">
                  Tell us what goes in the bag, how much it weighs and where it ends up. We will suggest a size and
                  thickness, then send a sample to test.
                </p>
                <p className="muted">Selling under your own brand? We can pack bags with your private label.</p>
              </div>
              <ArrowLink href="/contact?reason=quote" size="large">
                Start a custom order
              </ArrowLink>
            </div>
            <div className={`on-dark ${styles.spec}`}>
              <dl>
                {spec.map(([term, value]) => (
                  <div key={term}>
                    <dt className="small muted">{term}</dt>
                    <dd className="label">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.strip}>
                <p className="label">Try a sample before you order</p>
                <ArrowLink href="/request-a-sample" variant="deeper">
                  Request<span className="sr-only"> a sample</span>
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.waste}>
        <div className={`wrap ${styles.wasteInner}`}>
          <Heading tag="Lower-waste options" title="Three ways to use less new plastic">
            <ArrowLink href="/sustainability#materials" variant="deep">
              Compare materials
            </ArrowLink>
          </Heading>
          <ul className={styles.materials}>
            {materials.map(({ name, text, best }, i) => (
              <li key={name} {...reveal("up", i)}>
                <h3 className="light-title">{name}</h3>
                <p>{text}</p>
                <p className="label accent">{best}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
