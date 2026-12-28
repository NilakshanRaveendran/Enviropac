import type { Metadata } from "next";
import pellets from "@/assets/photo-pellets.jpg";
import { Button } from "@/components/Button";
import { Certifications } from "@/components/Certifications";
import { Leaf } from "@/components/Leaf";
import { PageIntro } from "@/components/PageIntro";
import { reveal } from "@/lib/reveal";
import styles from "./sustainability.module.css";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Recycled content, compostable film and lighter film: three ways to cut the footprint of a bag.",
};

const materials = [
  {
    name: "Recycled content",
    text: "Film made with plastic that has already been used once.",
    use: "General waste, construction, industrial liners",
    after: "Landfill, or film recycling where offered",
    ask: "The recycled percentage in writing",
  },
  {
    name: "Compostable",
    text: "Film that breaks down in a composting facility with the food inside it.",
    use: "Food scraps and organics collection",
    after: "A program that accepts compostable bags",
    ask: "The certification for that product",
    dark: true,
  },
  {
    name: "Lighter film",
    text: "The same strength from less plastic, by matching thickness to load.",
    use: "High-volume, low-weight waste",
    after: "The same route as today, with less material",
    ask: "A sample to load test",
  },
];

const plant = [
  ["Reuse trim", "[Confirm: how edge trim and start-up film are reprocessed]"],
  ["Right-size orders", "We check load and bin size before quoting, so you do not buy film you do not need."],
  ["Clear labels", "Material and disposal marks can be printed on the bags."],
];

export default function Sustainability() {
  return (
    <>
      <PageIntro
        title="Waste less, starting with the spec"
        lead="There is no single greenest bag. The better choice is the one that fits the load and has somewhere to go afterwards."
        leadMobile="The better choice is the one that fits the load and has somewhere to go afterwards."
        action={
          <div className="only-desktop" {...reveal("up", 2)}>
            <Button href="/contact">Ask about materials</Button>
          </div>
        }
        photo={<Leaf src={pellets} alt="Shredded recycled plastic held in an open hand" w={540} h={500} r={180} preload />}
      />

      <section id="materials" tabIndex={-1} className={`wrap ${styles.materials}`}>
        <h2 className={`h2 ${styles.title}`} {...reveal()}>
          Three ways to cut the footprint of a bag
        </h2>
        <div className={styles.cards}>
          {materials.map(({ name, text, use, after, ask, dark }, i) => (
            <article key={name} className={`${styles.card} ${dark ? `on-dark ${styles.dark}` : ""}`} {...reveal("up", i * 1.5)}>
              <h3 className="h3">{name}</h3>
              <p className="muted">{text}</p>
              <dl>
                <div>
                  <dt>Use it for</dt>
                  <dd className="muted">{use}</dd>
                </div>
                <div>
                  <dt>After use</dt>
                  <dd className="muted">{after}</dd>
                </div>
                <div className="only-desktop">
                  <dt>Ask us for</dt>
                  <dd className="muted">{ask}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="mist only-desktop">
        <div className={`wrap ${styles.plant}`}>
          <h2 className="h2" {...reveal()}>
            What we do in our own plant
          </h2>
          <div className={styles.plantGrid}>
            {plant.map(([title, text], i) => (
              <div key={title} {...reveal("up", i)}>
                <h3 className="h3">{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Certifications title="Certificates you can check" note="[Confirm which certificates apply to each product]" />
    </>
  );
}
