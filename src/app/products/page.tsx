import type { Metadata } from "next";
import printing from "@/assets/photo-printing.jpg";
import { Button } from "@/components/Button";
import { Leaf } from "@/components/Leaf";
import { PageIntro } from "@/components/PageIntro";
import { rangeHref, ranges } from "@/lib/products";
import { reveal } from "@/lib/reveal";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "Products",
  description: "Garbage bags, compostable bags, retail packaging and film, made to your size, thickness, colour and print.",
};

const guide = [
  ["Food scraps", "Compostable liners", "Your hauler accepts bagged organics"],
  ["Office and washroom bins", "Regular garbage bags", "Size to the bin, not above it"],
  ["Building waste", "Heavy-duty bags", "Sharp or heavy loads need thicker film"],
  ["Produce or bakery", "Bags on a roll (PTO)", "Food contact approval for the film"],
  ["Your own packing line", "Rollstock", "Roll width, core size and seal range"],
];

export default function Products() {
  return (
    <>
      <PageIntro
        title="Packaging by the roll, case or skid"
        lead="Start with a range, then choose your size, thickness, colour and print. Most products can be made to order."
        leadMobile="Start with a range, then choose your size, thickness, colour and print."
        leadWidth={520}
        pad={[64, 64]}
        photo={
          <Leaf src={printing} alt="Printing presses in a row on a plant floor" w={560} h={400} r={160} preload className="only-desktop" />
        }
      />

      <div className={`wrap ${styles.ranges}`}>
        {ranges.map((range) => (
          <section key={range.slug} id={range.slug} tabIndex={-1} className={styles.range}>
            <Leaf src={range.photo} srcMobile={range.photoMobile} alt={range.alt} w={560} h={520} r={160} />
            <div className={styles.copy}>
              <h2 className="h2" {...reveal()}>
                {range.name}
              </h2>
              <p className="muted only-desktop" {...reveal("up", 1)}>
                {range.summary}
              </p>
              <ul className={styles.list}>
                {range.items.map(({ name, use }, i) => (
                  <li key={name} {...reveal("up", i + 1)}>
                    <h3 className="h4">{name}</h3>
                    <p className="muted">{use}</p>
                  </li>
                ))}
              </ul>
              <div {...reveal("up", 4)}>
                <Button href={rangeHref(range.slug)} variant="secondary" className="only-desktop">
                  View range<span className="sr-only">: {range.name}</span>
                </Button>
                <Button href={rangeHref(range.slug)} variant="text" className="only-mobile">
                  View range<span className="sr-only">: {range.name}</span>
                </Button>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="mist only-desktop">
        <div className={`wrap ${styles.guide}`}>
          <h2 className="h2" {...reveal()}>
            Which one do I need?
          </h2>
          <div className={styles.table} {...reveal("up", 1)}>
            <table>
              <thead>
                <tr className="label">
                  <th scope="col">What you are packing</th>
                  <th scope="col">Start with</th>
                  <th scope="col">Check first</th>
                </tr>
              </thead>
              <tbody>
                {guide.map(([packing, start, check]) => (
                  <tr key={packing}>
                    <th scope="row" className="h4">
                      {packing}
                    </th>
                    <td>{start}</td>
                    <td className="muted">{check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
