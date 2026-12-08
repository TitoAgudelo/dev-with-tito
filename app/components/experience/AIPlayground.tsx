"use client";

import Link from "next/link";
import type { PointerEvent } from "react";

import { liveDemos, upcomingDemos, type PlaygroundDemo } from "../../../content/ai-playground";

function handleTilt(event: PointerEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--tilt-x", `${y * -5}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${x * 7}deg`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

function CardContent({ demo, position }: { readonly demo: PlaygroundDemo; readonly position: number }) {
  return (
    <>
      <span className="playground-card__index">0{position}</span>
      {demo.href ? <span className="playground-card__signal" aria-hidden="true" /> : null}
      <h3>{demo.title}</h3>
      <p>{demo.detail}</p>
      <small>{demo.status}</small>
    </>
  );
}

export default function AIPlayground() {
  return (
    <section className="playground-section" data-nav-theme="light" aria-labelledby="playground-title">
      <div className="experience-container">
        <header className="playground-header">
          <div><p className="experience-kicker">05 · AI playground</p><h2 id="playground-title">AI prototypes with boundaries.</h2></div>
          <p>Small, inspectable demonstrations—not vague claims about intelligence.</p>
        </header>
        <div className="playground-grid">
          {liveDemos.map((demo, index) => (
            <Link key={demo.id} href={demo.href} className="playground-card" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
              <CardContent demo={demo} position={index + 1} />
            </Link>
          ))}
        </div>
        <div className="playground-grid playground-grid--progress">
          {upcomingDemos.map((demo, index) => (
            <article key={demo.id} className="playground-card playground-card--progress">
              <CardContent demo={demo} position={liveDemos.length + index + 1} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
