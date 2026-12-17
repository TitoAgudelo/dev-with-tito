"use client";

import { useEffect, useState } from "react";

import { HOME_COPY } from "../../../content/home";

const REFRESH_MS = 30_000;
const { time: copy } = HOME_COPY;

/** Server renders the fallback sentence; the browser swaps in the live Bogotá time. */
export default function LocalTime() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", { timeZone: copy.timeZone, hour: "numeric", minute: "2-digit" });
    const tick = () => setNow(format.format(new Date()));
    tick();
    const interval = window.setInterval(tick, REFRESH_MS);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <p className="log home-time">
      <span className="home-dot" aria-hidden="true" />
      {now ? <><b>{now} {copy.inCity}</b> · {copy.suffix}</> : copy.fallback}
    </p>
  );
}
