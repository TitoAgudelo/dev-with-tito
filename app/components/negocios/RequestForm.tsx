"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- on work.tito.website "/" is a middleware rewrite to a different root layout; a full navigation is intended. */

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { NEGOCIOS_WHATSAPP } from "../../../content/negocios";
import {
  BUDGET_OPTIONS,
  FORM_COPY as copy,
  FORM_STEPS as STEPS,
  NEED_OPTIONS,
  PLAN_TO_NEEDS,
  SECTOR_OPTIONS,
  TIMELINE_OPTIONS,
  WEB_MINIMUM_NOTE,
  type Option,
} from "../../../content/solicitud";

interface FormState {
  needs: string[];
  description: string;
  timeline: string;
  targetDate: string;
  budget: string;
  businessName: string;
  sector: string;
  name: string;
  whatsapp: string;
  email: string;
  consent: boolean;
  website: string;
}

const EMPTY: FormState = {
  needs: [],
  description: "",
  timeline: "",
  targetDate: "",
  budget: "",
  businessName: "",
  sector: "",
  name: "",
  whatsapp: "",
  email: "",
  consent: false,
  website: "",
};

function today(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function Chips({
  options,
  selected,
  onToggle,
  multiple,
  label,
}: {
  readonly options: readonly Option[];
  readonly selected: readonly string[];
  readonly onToggle: (id: string) => void;
  readonly multiple: boolean;
  readonly label: string;
}) {
  return (
    <div className="solicitud-chips" role={multiple ? "group" : "radiogroup"} aria-label={label}>
      {options.map((option) => {
        const active = selected.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            className={`solicitud-chip${active ? " is-active" : ""}`}
            role={multiple ? "checkbox" : "radio"}
            aria-checked={active}
            onClick={() => onToggle(option.id)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default function RequestForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [context, setContext] = useState<{ plan: string | null; page: string; utm: Record<string, string> }>({
    plan: null,
    page: "",
    utm: {},
  });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const ids = useId();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get("plan");
    const utm: Record<string, string> = {};
    params.forEach((value, key) => {
      if (key.startsWith("utm_")) utm[key] = value;
    });
    setContext({ plan, page: document.referrer || window.location.href, utm });
    const fromNeed = (params.get("need") ?? "").split(",").filter((need) => NEED_OPTIONS.some((option) => option.id === need));
    const needs = fromNeed.length ? fromNeed : plan && PLAN_TO_NEEDS[plan] ? [...PLAN_TO_NEEDS[plan]] : [];
    const description = (params.get("desc") ?? "").slice(0, 2000);
    if (needs.length || description) {
      setForm((current) => ({ ...current, needs: needs.length ? needs : current.needs, description: description || current.description }));
    }
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, status]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError(null);
  };

  const toggleNeed = (id: string) =>
    update("needs", form.needs.includes(id) ? form.needs.filter((need) => need !== id) : [...form.needs, id]);

  const stepError = (index: number): string | null => {
    if (index === 0 && form.needs.length === 0) return copy.errors.needs;
    if (index === 1 && form.description.trim().length < 5) return copy.errors.description;
    if (index === 2 && !form.timeline) return copy.errors.choose;
    if (index === 3 && !form.budget) return copy.errors.budget;
    if (index === 5) {
      if (form.name.trim().length < 2) return copy.errors.name;
      if (form.whatsapp.replace(/\D/g, "").length < 8) return copy.errors.whatsapp;
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return copy.errors.email;
      if (!form.consent) return copy.errors.consent;
    }
    return null;
  };

  const next = () => {
    const problem = stepError(step);
    if (problem) {
      setError(problem);
      return;
    }
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const back = () => {
    setError(null);
    setStep((current) => Math.max(current - 1, 0));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    const problem = stepError(step);
    if (problem) {
      setError(problem);
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sourcePlan: context.plan,
          sourcePage: context.page,
          utm: context.utm,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? copy.errors.server);
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError(copy.errors.network);
      setStatus("idle");
    }
  };

  if (status === "sent") {
    const whatsappHref = NEGOCIOS_WHATSAPP
      ? `https://wa.me/${NEGOCIOS_WHATSAPP}?text=${encodeURIComponent(copy.success.whatsappMessage(form.name.trim()))}`
      : null;
    return (
      <div className="solicitud-card solicitud-done" aria-live="polite">
        <span className="solicitud-done__icon" aria-hidden="true">✓</span>
        <h1 ref={headingRef} tabIndex={-1}>{copy.success.title(form.name.trim().split(" ")[0])}</h1>
        <p>{copy.success.body}</p>
        <div className="n-actions">
          {whatsappHref ? <a className="n-btn n-btn--blue" href={whatsappHref}>{copy.success.whatsapp}</a> : null}
          <a className="n-btn n-btn--outline-ink" href="/">{copy.success.home}</a>
        </div>
      </div>
    );
  }

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <form className="solicitud-card" onSubmit={submit} noValidate>
      <div className="solicitud-progress" aria-hidden="true">
        <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>
      <p className="solicitud-step">{copy.stepOf(step + 1, STEPS.length)}</p>
      <h1 ref={headingRef} tabIndex={-1}>{current.title}</h1>
      <p className="solicitud-hint">{current.hint}</p>

      <div className="solicitud-body">
        {step === 0 ? (
          <Chips options={NEED_OPTIONS} selected={form.needs} onToggle={toggleNeed} multiple label={current.title} />
        ) : null}

        {step === 1 ? (
          <>
            <label className="visually-hidden" htmlFor={`${ids}-description`}>{current.title}</label>
            <textarea
              id={`${ids}-description`}
              className="solicitud-input"
              rows={4}
              maxLength={2000}
              placeholder={copy.descriptionPlaceholder}
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
            />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Chips options={TIMELINE_OPTIONS} selected={[form.timeline]} onToggle={(id) => update("timeline", id)} multiple={false} label={current.title} />
            <label className="solicitud-label" htmlFor={`${ids}-date`}>{copy.dateLabel} <span>{copy.optional}</span></label>
            <input
              id={`${ids}-date`}
              className="solicitud-input solicitud-input--date"
              type="date"
              min={today()}
              value={form.targetDate}
              onChange={(event) => update("targetDate", event.target.value)}
            />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <Chips options={BUDGET_OPTIONS} selected={[form.budget]} onToggle={(id) => update("budget", id)} multiple={false} label={current.title} />
            {WEB_MINIMUM_NOTE ? <p className="solicitud-note">{WEB_MINIMUM_NOTE}</p> : null}
          </>
        ) : null}

        {step === 4 ? (
          <>
            <label className="solicitud-label" htmlFor={`${ids}-business`}>{copy.businessLabel} <span>{copy.optional}</span></label>
            <input
              id={`${ids}-business`}
              className="solicitud-input"
              maxLength={160}
              autoComplete="organization"
              value={form.businessName}
              onChange={(event) => update("businessName", event.target.value)}
            />
            <p className="solicitud-label">{copy.sectorLabel} <span>{copy.optional}</span></p>
            <Chips
              options={SECTOR_OPTIONS}
              selected={[form.sector]}
              onToggle={(id) => update("sector", form.sector === id ? "" : id)}
              multiple={false}
              label={copy.sectorLabel}
            />
          </>
        ) : null}

        {step === 5 ? (
          <>
            <label className="solicitud-label" htmlFor={`${ids}-name`}>{copy.nameLabel}</label>
            <input
              id={`${ids}-name`}
              className="solicitud-input"
              maxLength={120}
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
            />
            <label className="solicitud-label" htmlFor={`${ids}-whatsapp`}>{copy.whatsappLabel}</label>
            <input
              id={`${ids}-whatsapp`}
              className="solicitud-input"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={copy.whatsappPlaceholder}
              value={form.whatsapp}
              onChange={(event) => update("whatsapp", event.target.value)}
            />
            <label className="solicitud-label" htmlFor={`${ids}-email`}>{copy.emailLabel} <span>{copy.optional}</span></label>
            <input
              id={`${ids}-email`}
              className="solicitud-input"
              type="email"
              autoComplete="email"
              maxLength={254}
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
            />
            <label className="solicitud-consent">
              <input type="checkbox" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} />
              <span>
                {copy.consentBefore}{" "}
                <a href="/privacidad" target="_blank" rel="noopener">{copy.consentLink}</a>.
              </span>
            </label>
            <div className="solicitud-honeypot" aria-hidden="true">
              <label htmlFor={`${ids}-website`}>{copy.honeypotLabel}</label>
              <input id={`${ids}-website`} tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} />
            </div>
          </>
        ) : null}
      </div>

      <p className="solicitud-error" role="alert">{error ?? ""}</p>

      <div className="solicitud-nav">
        {step > 0 ? <button type="button" className="n-btn n-btn--outline-ink" onClick={back}>{copy.back}</button> : <span />}
        <button type="submit" className="n-btn n-btn--blue" disabled={status === "sending"}>
          {isLast ? (status === "sending" ? copy.sending : copy.send) : copy.next}
        </button>
      </div>
    </form>
  );
}
