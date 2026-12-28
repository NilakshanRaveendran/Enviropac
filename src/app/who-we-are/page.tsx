import type { Metadata } from "next";
import garbage from "@/assets/photo-garbage.jpg";
import { Certifications } from "@/components/Certifications";
import { Leaf } from "@/components/Leaf";
import { PageIntro } from "@/components/PageIntro";
import { reveal } from "@/lib/reveal";
import styles from "./who.module.css";

export const metadata: Metadata = {
  title: "Who we are",
  description: "EnviroPac makes sustainable, flexible packaging for businesses that want less waste without weaker bags.",
};

const facts = [
  { value: "[Year]", label: "Founded" },
  { value: "[Plant size]", label: "Manufacturing space" },
  { value: "[Volume]", label: "Film made each year" },
  { value: "[Number]", label: "People on the team", desktopOnly: true },
];

const values = [
  ["Empower", "Give customers clear facts about materials, so they can choose well."],
  ["Execute", "Deliver the size, strength and date we agreed."],
  ["Excel", "Keep improving the film, and keep using less of it."],
];

export default function WhoWeAre() {
  return (
    <>
      <PageIntro
        title="We think past the bin"
        lead="EnviroPac makes sustainable, flexible packaging for businesses that want less waste without weaker bags."
        titleWidth={660}
        leadWidth={560}
        photo={<Leaf src={garbage} alt="Tied black garbage bag against a plain wall" w={500} h={440} r={180} hm={280} preload />}
      />

      <section className={`wrap ${styles.story}`}>
        <h2 className="h2" {...reveal()}>
          We start with where the bag ends up, then work back to the film
        </h2>
        <div className={styles.text}>
          <p className={styles.storyLead} {...reveal("up", 1)}>
            A bag that suits the job uses no more plastic than it needs, does not split, and goes to the right place
            afterwards. That is the standard we design to.
          </p>
          <p className="muted only-desktop" {...reveal("up", 2)}>
            Our ranges cover recycled-content garbage bags, compostable bags, retail packaging and film. We will also
            tell you when a simpler or lighter product would do the same work.
          </p>
          <p className="muted only-desktop" {...reveal("up", 3)}>
            [Company history: year founded, founders, key milestones]
          </p>
        </div>
      </section>

      <dl className={`wrap ${styles.facts}`}>
        {facts.map(({ value, label, desktopOnly }, i) => (
          <div key={value} className={desktopOnly ? "only-desktop" : undefined} {...reveal("up", i)}>
            <dt className="muted">{label}</dt>
            <dd className={`h4 accent ${styles.value}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="deep on-dark">
        <div className={`wrap ${styles.values}`}>
          <h2 className="h2" {...reveal()}>
            What we hold ourselves to
          </h2>
          <div className={styles.valueGrid}>
            {values.map(([title, text], i) => (
              <div key={title} {...reveal("up", i * 1.5)}>
                <h3 className="display-l plain lime">{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Certifications />
    </>
  );
}
