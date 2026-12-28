import type { Metadata } from "next";
import compostable from "@/assets/photo-compostable-bag.jpg";
import { Button } from "@/components/Button";
import { Leaf } from "@/components/Leaf";
import { reveal } from "@/lib/reveal";
import styles from "./sent.module.css";
import { Summary } from "./Summary";

export const metadata: Metadata = { title: "Request sent", robots: { index: false } };

export default function RequestSent() {
  return (
    <section className="mist">
      <div className={`wrap ${styles.inner}`}>
        <Leaf src={compostable} alt="" w={560} h={560} r={200} preload className={styles.photo} />
        <div className={styles.copy}>
          <h1 className="display-l" {...reveal()}>
            We have your request
          </h1>
          <p className={`lead muted ${styles.lead}`} {...reveal("up", 1)}>
            We have sent a copy to your email. If we need more detail, we will contact you before anything ships.
          </p>
          <Summary />
          <div className={styles.actions} {...reveal("up", 3)}>
            <Button href="/" block>
              Back to home
            </Button>
            <Button href="/sustainability#materials" variant="secondary" block>
              Compare materials
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
