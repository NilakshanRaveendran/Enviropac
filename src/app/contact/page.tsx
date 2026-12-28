import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { reveal } from "@/lib/reveal";
import { site } from "@/lib/site";
import styles from "./contact.module.css";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a question, ask for a quote or arrange a visit.",
};

const details = [
  { label: "Phone", value: site.phone },
  { label: "Email", value: site.email },
  { label: "Address", value: site.address },
  { label: "Hours", value: site.hours, desktopOnly: true },
];

export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const { reason } = await searchParams;
  return (
    <>
      <PageIntro
        title="Talk to the people who make the film"
        lead="Send a question, ask for a quote or arrange a visit."
        titleWidth={900}
        leadWidth={900}
        pad={[80, 64]}
      />
      <div className={`wrap ${styles.body}`}>
        <dl className={styles.details}>
          {details.map(({ label, value, desktopOnly }, i) => (
            <div key={label} className={desktopOnly ? "only-desktop" : undefined} {...reveal("up", i)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ContactForm reason={typeof reason === "string" ? reason : undefined} />
      </div>
      <div className={`wrap ${styles.mapWrap}`}>
        {/* Replace with a map embed once the address is confirmed. */}
        <div className={`muted ${styles.map}`} {...reveal("scale")}>
          <span className="only-desktop">[Map: plant and office location]</span>
          <span className="only-mobile">[Map]</span>
        </div>
      </div>
    </>
  );
}
