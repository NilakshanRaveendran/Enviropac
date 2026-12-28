"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { LAST_REQUEST_KEY, submitForm } from "@/lib/submit";
import { reveal } from "@/lib/reveal";
import { useForm } from "@/lib/useForm";
import styles from "./request.module.css";

const chips = [
  { slug: "garbage-bags", label: "Garbage bags" },
  { slug: "compostable-bags-and-film", label: "Compostable" },
  { slug: "retail-packaging", label: "Retail packaging", short: "Retail" },
  { slug: "film-solutions", label: "Film" },
];

/** Offered only to visitors arriving from one of these ranges, as the design shows four choices. */
const extraChips = [
  { slug: "food-bags", label: "Food bags" },
  { slug: "medical-bags", label: "Medical bags" },
];

const quantities = ["Under 10,000 bags", "10,000 to 50,000 bags", "Over 50,000 bags", "Not sure yet"];
const printing = ["No printing", "Yes, printed", "Not sure yet"];
const toOptions = (list: string[]) => list.map((value) => ({ value, label: value }));

const messages = {
  packing: "Tell us what you will pack.",
  size: "Add a size, or write “not sure”.",
  name: "Enter your name.",
  company: "Enter your company name.",
  email: "Enter an email address like name@company.ca.",
  address: "Enter the address for the samples.",
};

export function SampleForm({ range }: { range?: string }) {
  const router = useRouter();
  const { errors, failed, form } = useForm(messages, async (values) => {
    await submitForm("sample", values);
    // Kept in this tab only, so the confirmation page can repeat the request back.
    const { range, packing, size } = values;
    sessionStorage.setItem(LAST_REQUEST_KEY, JSON.stringify({ range, packing, size }));
    router.push("/request-a-sample/sent");
  });
  const options: { slug: string; label: string; short?: string }[] = [
    ...chips,
    ...extraChips.filter(({ slug }) => slug === range),
  ];
  const selected = options.some(({ slug }) => slug === range) ? range : "compostable-bags-and-film";

  return (
    <form {...form} className={styles.form}>
      <fieldset className={styles.chips} {...reveal()}>
        <legend className="label">What would you like to try?</legend>
        <div>
          {options.map(({ slug, label, short }) => (
            <label key={slug} className="label">
              <input type="radio" name="range" value={label} defaultChecked={slug === selected} />
              <span className={short && "only-desktop"}>{label}</span>
              {short && <span className="only-mobile">{short}</span>}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.row} {...reveal("up", 1)}>
        <Field name="packing" label="What will you pack?" placeholder="Food scraps, 20 lb per bag" required error={errors.packing} />
        <Field name="size" label="Bag or bin size" placeholder="35 × 50 in, or not sure" required error={errors.size} />
      </div>
      <div className={styles.row} {...reveal("up", 2)}>
        <Field name="quantity" label="Quantity per month" type="select" placeholder="Select a range" options={toOptions(quantities)} />
        <Field name="printing" label="Printing needed?" type="select" options={toOptions(printing)} defaultValue="No printing" className="only-desktop" />
      </div>
      <hr className="rule" />
      <div className={styles.row} {...reveal()}>
        <Field name="name" label="Name" placeholder="First and last name" autoComplete="name" required error={errors.name} />
        <Field name="company" label="Company" placeholder="Company name" autoComplete="organization" required error={errors.company} />
      </div>
      <div className={styles.row} {...reveal()}>
        <Field name="email" label="Email" type="email" placeholder="name@company.ca" autoComplete="email" required error={errors.email} />
        <Field name="phone" label="Phone (optional)" type="tel" placeholder="Phone number" autoComplete="tel" className="only-desktop" />
      </div>
      <div {...reveal()}>
        <Field name="address" label="Delivery address" placeholder="Street, city, province, postal code" autoComplete="street-address" required error={errors.address} />
      </div>
      <div {...reveal()}>
        <Field name="notes" label="Anything else we should know?" type="area" placeholder="Problems with your current bags, deadlines, artwork" />
      </div>
      <label className={`only-desktop ${styles.check}`} {...reveal()}>
        <input type="checkbox" name="updates" value="yes" />
        <span>Send me product updates by email (optional)</span>
      </label>
      <div {...reveal()}>
        <Button type="submit" block>
          Request a sample
        </Button>
        <p role="alert" className={styles.failed}>
          {failed && "Something went wrong and your request was not sent. Please try again."}
        </p>
      </div>
    </form>
  );
}
