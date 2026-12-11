"use client";

import { Mic, SendHorizontal, Smile } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { NEGOCIOS_COPY } from "../../../content/negocios";

/**
 * Progressive enhancement for the chat landing:
 * - bubbles slide in as they enter the viewport (content is fully visible without JS)
 * - the sidebar topic for the chapter in view is marked as current
 */
export function ChatEnhancer() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".c-app");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let revealObserver: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      root.classList.add("c-animate");
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObserver?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      root.querySelectorAll("[data-reveal]").forEach((element) => revealObserver?.observe(element));
    }

    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(".c-topics a[href^='#']"));
    const sections = links
      .map((link) => document.getElementById(link.getAttribute("href")!.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const topicObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        for (const link of links) {
          if (link.getAttribute("href") === `#${visible.target.id}`) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => topicObserver.observe(section));

    return () => {
      revealObserver?.disconnect();
      topicObserver.disconnect();
      root.classList.remove("c-animate");
    };
  }, []);

  return null;
}

/** The message box: whatever the visitor types becomes the start of the request form. */
export function Composer({ placeholder, sendLabel, whatsappHref }: { readonly placeholder: string; readonly sendLabel: string; readonly whatsappHref: string }) {
  const [text, setText] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    window.location.href = value ? `/solicitud?desc=${encodeURIComponent(value.slice(0, 1000))}` : "/solicitud";
  };

  return (
    <form className="c-composer" onSubmit={submit} aria-label={NEGOCIOS_COPY.ui.composerLabel}>
      <div className="c-composer__field">
        <Smile size={22} aria-hidden="true" className="c-composer__emoji" />
        <label htmlFor="c-composer-input" className="visually-hidden">{placeholder}</label>
        <input
          id="c-composer-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={placeholder}
          maxLength={1000}
          autoComplete="off"
          enterKeyHint="send"
        />
      </div>
      {text.trim() ? (
        <button type="submit" className="c-composer__send" aria-label={sendLabel}>
          <SendHorizontal size={20} aria-hidden="true" />
        </button>
      ) : (
        <a className="c-composer__send" href={whatsappHref} aria-label={NEGOCIOS_COPY.ui.composerWhatsapp}>
          <Mic size={20} aria-hidden="true" />
        </a>
      )}
    </form>
  );
}
