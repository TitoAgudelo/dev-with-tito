"use client";

import { useRef, useState, type FocusEvent, type FormEvent } from "react";

import { CONTACT_PAGE } from "../../../content/contact";

const { form: copy } = CONTACT_PAGE;
const FIELDS = ["name", "email", "message"] as const;
type Field = (typeof FIELDS)[number];
type Values = Readonly<Record<Field, string>> & { readonly topic: string; readonly website: string };

const EMPTY: Values = { name: "", email: "", message: "", topic: "", website: "" };
const LIMITS = { name: 80, email: 254, message: 2000 } as const;

function fieldError(field: Field, value: string): string {
  const text = value.trim();
  if (field === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) ? "" : copy.errors.email;
  return text ? "" : copy.errors[field];
}

/** Keeps the focused field on screen once the phone keyboard has opened. */
function revealOnFocus(event: FocusEvent<HTMLElement>) {
  const element = event.currentTarget;
  if (!window.matchMedia("(max-width: 899px)").matches) return;
  window.setTimeout(() => element.scrollIntoView({ block: "nearest" }), 250);
}

export default function ContactPanel() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const [height, setHeight] = useState<number>();
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) setErrors((current) => ({ ...current, [key]: fieldError(key as Field, value) }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (pending.current) return;
    const found = Object.fromEntries(FIELDS.map((field) => [field, fieldError(field, values[field])])) as Record<Field, string>;
    setErrors(found);
    const invalid = FIELDS.find((field) => found[field]);
    if (invalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${invalid}"]`)?.focus();
      return;
    }
    pending.current = true;
    setStatus("sending");
    setFailure("");
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email,
          subject: `${values.topic || copy.defaultSubject} — ${values.name.trim()}`,
          message: values.message,
          website: values.website,
        }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setFailure(data.error ?? copy.errors.failed);
        setStatus("idle");
        return;
      }
      // The confirmation takes the form's height, so the page does not jump.
      setHeight(formRef.current?.offsetHeight);
      setStatus("sent");
    } catch {
      setFailure(copy.errors.network);
      setStatus("idle");
    } finally {
      pending.current = false;
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    maxLength: LIMITS[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onBlur: () => setErrors((current) => ({ ...current, [field]: fieldError(field, values[field]) })),
    onFocus: revealOnFocus,
  });

  // Always in the layout: an error appearing on blur must not move the button being tapped.
  const errorFor = (field: Field) => <p id={`contact-${field}-error`} className="contact-error">{errors[field]}</p>;

  return (
    <div className="contact-panel">
      {status === "sent" ? (
        <div className="contact-success" style={{ minHeight: height }} ref={(node) => node?.focus({ preventScroll: true })} tabIndex={-1}>
          <p>{copy.success}</p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate aria-label={copy.label}>
          <div className="contact-pair">
            <div>
              <label htmlFor="contact-name">{copy.name}</label>
              <input {...fieldProps("name")} autoComplete="name" onChange={(event) => set("name", event.target.value)} />
              {errorFor("name")}
            </div>
            <div>
              <label htmlFor="contact-email">{copy.email}</label>
              <input {...fieldProps("email")} type="email" autoComplete="email" onChange={(event) => set("email", event.target.value)} />
              {errorFor("email")}
            </div>
          </div>
          <fieldset>
            <legend>{copy.topicLegend}</legend>
            <div className="contact-chips">
              {copy.topics.map((topic) => (
                <label key={topic}>
                  <input type="radio" name="topic" value={topic} checked={values.topic === topic} onChange={() => set("topic", topic)} />
                  <span>{topic}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="contact-message">{copy.message}</label>
            <textarea
              {...fieldProps("message")}
              rows={4}
              onChange={(event) => {
                set("message", event.target.value);
                const box = event.target;
                box.style.height = "auto";
                box.style.height = `${box.scrollHeight + 2}px`;
              }}
            />
            {errorFor("message")}
          </div>
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">{copy.honeypot}</label>
            <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => set("website", event.target.value)} />
          </div>
          <button type="submit" className="contact-submit" disabled={status === "sending"}>
            {status === "sending" ? copy.sending : copy.submit}
          </button>
        </form>
      )}
      <p className="contact-status" role="status" aria-live="polite">{status === "sent" ? <span className="visually-hidden">{copy.success}</span> : failure}</p>
    </div>
  );
}
