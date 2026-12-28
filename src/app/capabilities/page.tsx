import type { Metadata } from "next";
import converting from "@/assets/photo-converting.jpg";
import extrusion from "@/assets/photo-extrusion.jpg";
import printing from "@/assets/photo-printing.jpg";
import { Button } from "@/components/Button";
import { Leaf } from "@/components/Leaf";
import { PageIntro } from "@/components/PageIntro";
import { PointList } from "@/components/PointList";
import { reveal } from "@/lib/reveal";
import styles from "./capabilities.module.css";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Extrusion, printing and converting work as one process, from the first roll to the last case.",
};

const orderSteps = [
  ["Tell us the job", "What you pack, how much it weighs and where it ends up."],
  ["Try a sample", "We send film or bags close to what you need."],
  ["Approve the spec", "Size, thickness, colour, artwork and price in writing."],
  ["We make it", "Your order is run, packed and shipped."],
];

export default function Capabilities() {
  return (
    <>
      <PageIntro
        title="We control the film, so we control the bag"
        lead="Extrusion, printing and converting work as one process. That keeps size, strength and colour consistent from the first roll to the last case."
        leadMobile="Extrusion, printing and converting work as one process."
        titleWidth={900}
        leadWidth={680}
        action={
          <div {...reveal("up", 2)}>
            <Button href="/contact">Discuss a project</Button>
          </div>
        }
      />

      <section className={`wrap ${styles.extrusion}`}>
        <figure className={styles.figure}>
          <Leaf src={extrusion} alt="Tube of pale blue film being blown upwards through a ring" w={760} h={800} r={200} hm={380} from="left" />
          {/* The photo's licence requires this credit. */}
          <figcaption className={`muted ${styles.credit}`}>
            Photo: <a href="https://commons.wikimedia.org/wiki/File:Film_extrusion.jpg">Maarten Gielen</a>,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, cropped
          </figcaption>
        </figure>
        <div className={styles.copy}>
          <h2 className="h2" {...reveal()}>
            Extrusion
          </h2>
          <p className="muted" {...reveal("up", 1)}>
            Pellets are melted, pushed through a ring-shaped die and blown into a tall tube of film.
            <span className="only-desktop"> As it cools, it is flattened and wound onto a roll.</span>
          </p>
          <PointList
            items={[
              { title: "Thickness", text: "Set by the size of the bubble and the speed of the line." },
              { title: "Blend", text: "Recycled content, colour and additives are mixed in here." },
              { title: "Width", text: "Tubing, sheeting or film to match your equipment.", desktopOnly: true },
            ]}
          />
        </div>
      </section>

      <section className="mist">
        <div className={`wrap ${styles.split}`}>
          <Leaf src={printing} alt="Printing presses in a row on a plant floor" w={580} h={500} r={160} hm={280} from="right" className={styles.right} />
          <div className={styles.copy}>
            <h2 className="h2" {...reveal()}>
              Printing
            </h2>
            <p className="muted" {...reveal("up", 1)}>
              Logos, instructions and sorting marks are printed on the film before it becomes a bag.
            </p>
            <PointList
              className={styles.pair}
              items={[
                { title: "Colours", text: "Matched to your brand reference." },
                { title: "Artwork", text: "Checked with you on a proof first." },
              ]}
            />
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.split}`}>
        <Leaf src={converting} alt="White plastic film running over the rollers of a machine" w={580} h={500} r={160} hm={280} from="left" />
        <div className={styles.copy}>
          <h2 className="h2" {...reveal()}>
            Converting
          </h2>
          <p className="muted" {...reveal("up", 1)}>
            Film is sealed, cut and packed in the format your team or <span className="only-desktop">your </span>
            customers will use.
          </p>
          <PointList
            className={styles.pair}
            items={[
              { title: "Seals", text: "Flat, star or gusset." },
              { title: "Formats", text: "Loose, on a roll, or sheeting." },
            ]}
          />
        </div>
      </section>

      <section className="deep on-dark">
        <div className={`wrap ${styles.orders}`}>
          <h2 className="h2" {...reveal()}>
            How a custom order runs
          </h2>
          <ol className={styles.steps}>
            {orderSteps.map(([title, text], i) => (
              <li key={title} {...reveal("up", i * 1.5)}>
                <span className="display-l plain lime" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className={`h4 ${styles.stepTitle}`}>{title}</h3>
                  <p className="muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
