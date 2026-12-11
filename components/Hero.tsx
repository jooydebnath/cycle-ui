"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Countdown from "./Countdown";

const words = ["Cool", "Earth.", "Fast."];

const chips = [
  { text: "⚡ Under 12 min charge", style: { top: "6%", left: "-8%" }, delay: 0 },
  { text: "∞ Virtually infinite range", style: { top: "46%", right: "-9%" }, delay: 1.2 },
  { text: "☀ Solar powered", style: { bottom: "20%", left: "-6%" }, delay: 2.4 },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [9, -9]), { stiffness: 110, damping: 16 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 110, damping: 16 });

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            The e-mobility revolution
          </motion.p>

          <h1 aria-label="Cool Earth. Fast.">
            {words.map((w, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className={`word ${w === "Fast." ? "grad" : ""}`}
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            FaZtBatts charge in minutes, COMBO turns every plug into a charge point, and SolaRose brings solar power
            anywhere there is sunshine. Pollution-free transport, affordable for everyone.
          </motion.p>

          <motion.div className="cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            <a className="btn" href="#signup">Get early access</a>
            <a className="btn btn-ghost" href="#revolutions">Explore the revolutions</a>
          </motion.div>

          <Countdown />
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
            my.set(((e.clientY - r.top) / r.height) * 2 - 1);
          }}
          onPointerLeave={() => { mx.set(0); my.set(0); }}
        >
          <motion.div className="tilt" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
            <div className="photo hero-photo">
              <Image src="/img/hero-bear.jpg" alt="A polar bear in sunglasses riding an e-bike: Cool Earth Fast" width={1125} height={973} priority sizes="(max-width: 820px) 90vw, 520px" />
            </div>

            <div className="chip charge-chip" aria-hidden="true">
              <span>Charging</span>
              <div className="bar"><motion.i animate={reduce ? { width: "100%" } : { width: ["4%", "100%", "100%", "4%"] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", times: [0, 0.6, 0.85, 1] }} /></div>
              <b>12 min</b>
            </div>
          </motion.div>

          {chips.map((c) => (
            <motion.div
              key={c.text}
              className="chip float"
              style={c.style}
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
            >
              {c.text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
