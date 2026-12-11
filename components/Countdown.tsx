"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/config";

const target = Date.parse(site.launchDate);

export default function Countdown() {
  // null until mounted, which avoids a server/client hydration mismatch.
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (Number.isNaN(target) || left === null) return null;

  const pad = (n: number) => String(n).padStart(2, "0");
  const parts = [
    ["Days", Math.floor(left / 864e5)],
    ["Hours", Math.floor(left / 36e5) % 24],
    ["Minutes", Math.floor(left / 6e4) % 60],
    ["Seconds", Math.floor(left / 1e3) % 60],
  ] as const;

  return (
    <div className="countdown" role="timer" aria-label="Time until launch">
      {parts.map(([label, v]) => (
        <div key={label}>
          <b>{pad(v)}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
