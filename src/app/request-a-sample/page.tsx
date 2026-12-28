import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { reveal } from "@/lib/reveal";
import { site } from "@/lib/site";
import styles from "./request.module.css";
import { SampleForm } from "./SampleForm";

export const metadata: Metadata = {
  title: "Request a sample",
  description: "Tell us about the job and we will send film or bag samples in the right size and thickness.",
};

const next = [
  ["We read it", "A person on our team reviews your request."],
  ["We check the fit", "If something is unclear, we will call or email first."],
  ["We ship samples", "You load them up and tell us how they held."],
];

export default async function RequestSample({ searchParams }: PageProps<"/request-a-sample">) {
  const { range } = await searchParams;
  return (
    <>
      <PageIntro
        title="Request a sample"
        lead="Tell us about the job. Rough answers are fine, and we will suggest a size and thickness."
        leadMobile="Rough answers are fine. We will suggest a size and thickness."
        titleWidth={900}
        leadWidth={640}
        pad={[80, 64]}
      />
      <div className={`wrap ${styles.body}`}>
        <SampleForm range={typeof range === "string" ? range : undefined} />
        <aside className={`on-dark only-desktop ${styles.panel}`} {...reveal("right")}>
          <h2 className="h3">What happens next</h2>
          {next.map(([title, text]) => (
            <div key={title}>
              <h3 className="h4 lime">{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
          <hr className="rule" />
          <div>
            <p className="label">Prefer to talk?</p>
            <p className="h4 lime">{site.phone}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
