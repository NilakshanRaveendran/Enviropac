export type FormValues = Record<string, string>;

export const LAST_REQUEST_KEY = "enviropac:last-request";

/**
 * TODO: connect this to your email or CRM service.
 * Nothing is sent yet: both forms validate, call this, then show their success state.
 */
export async function submitForm(form: "sample" | "contact", values: FormValues): Promise<void> {
  if (process.env.NODE_ENV === "development") console.info(`[${form}] not sent, no backend connected`, values);
}
