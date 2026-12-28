"use client";

import { useState } from "react";
import type { FormValues } from "./submit";

/** Validates with the browser's own rules, but shows messages inline. */
export function useForm(messages: Record<string, string>, onValid: (values: FormValues) => Promise<void>) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const invalid = [...form.elements].filter(
      (el): el is HTMLInputElement => "validity" in el && "name" in el && !(el as HTMLInputElement).validity.valid,
    );
    setErrors(Object.fromEntries(invalid.map((el) => [el.name, messages[el.name] ?? "Please check this field."])));
    if (invalid[0]) {
      invalid[0].focus();
      return;
    }
    setBusy(true);
    setFailed(false);
    try {
      const values: FormValues = {};
      new FormData(form).forEach((value, key) => {
        values[key] = String(value).trim();
      });
      await onValid(values);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  // Clear a field's message as soon as it becomes valid.
  const onInput = (event: React.FormEvent<HTMLFormElement>) => {
    const { name, validity } = event.target as HTMLInputElement;
    if (validity?.valid && errors[name]) setErrors((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== name)));
  };

  return { errors, failed, form: { onSubmit, onInput, noValidate: true, "aria-busy": busy } };
}
