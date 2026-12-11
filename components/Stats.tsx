"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { site } from "@/lib/config";

function Counter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current || reduce) return;
    const el = ref.current;
    const c = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v)}${suffix}`),
    });
    return () => c.stop();
  }, [inView, value, prefix, suffix, reduce]);

  // Final value is the server-rendered text, so it is correct without JS or with reduced motion.
  return <span ref={ref}>{`${prefix}${value}${suffix}`}</span>;
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap stats-grid">
        {site.stats.map((s) => (
          <div key={s.label}>
            <b><Counter value={s.value} prefix={s.prefix} suffix={s.suffix} /></b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <p className="note">{site.statsNote}</p>
    </section>
  );
}
