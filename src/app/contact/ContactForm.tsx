"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { reveal } from "@/lib/reveal";
import { submitForm } from "@/lib/submit";
import { useForm } from "@/lib/useForm";
import styles from "./contact.module.css";

const reasons = [
  { value: "quote", label: "Get a quote" },
  { value: "question", label: "Ask a question" },
  { value: "visit", label: "Arrange a visit" },
  { value: "spec-sheet", label: "Request a spec sheet" },
];

const messages = {
  name: "Enter your name.",
  email: "Enter an email address like name@company.ca.",
  message: "Tell us how we can help.",
};

export function ContactForm({ reason }: { reason?: string }) {
  const [sent, setSent] = useState(false);
  const { errors, failed, form } = useForm(messages, async (values) => {
    await submitForm("contact", values);
    setSent(true);
  });

  if (sent)
    return (
      <div className={styles.sent} role="status">
        <h2 className="h3">We have your message</h2>
        <p className="muted">Someone on our team will get back to you.</p>
      </div>
    );

  return (
    <form {...form} className={styles.form}>
      <h2 className="h3" {...reveal()}>
        Send a message
      </h2>
      <div className={styles.row} {...reveal()}>
        <Field name="name" label="Name" placeholder="First and last name" autoComplete="name" required error={errors.name} />
        <Field name="company" label="Company" placeholder="Company name" autoComplete="organization" className="only-desktop" />
      </div>
      <div className={styles.row} {...reveal()}>
        <Field name="email" label="Email" type="email" placeholder="name@company.ca" autoComplete="email" required error={errors.email} />
        <Field
          name="reason"
          label="Reason"
          type="select"
          options={reasons}
          defaultValue={reasons.some(({ value }) => value === reason) ? reason : "quote"}
        />
      </div>
      <div {...reveal()}>
        <Field name="message" label="Message" type="area" placeholder="How can we help?" required error={errors.message} />
      </div>
      <div {...reveal()}>
        <Button type="submit" block>
          Send message
        </Button>
        <p role="alert" className={styles.failed}>
          {failed && "Something went wrong and your message was not sent. Please try again."}
        </p>
      </div>
    </form>
  );
}
