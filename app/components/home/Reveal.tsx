"use client";

import { useEffect } from "react";

/** Fades sections in as they enter the viewport. Without JS or with reduced motion they are simply there. */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only hide what is still below the fold, so nothing on screen blinks.
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    for (const element of targets) {
      element.setAttribute("data-pending", "");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      targets.forEach((element) => element.removeAttribute("data-pending"));
    };
  }, []);

  return null;
}
