"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function Revolutions() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const r = site.revolutions[active];
  const [main, second] = r.images;

  return (
    <section className="section tinted" id="revolutions">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">Three stacked revolutions</p>
          <h2>Fast charging. Infinite range. Solar anywhere.</h2>
        </Reveal>

        <div className="tabs" role="tablist" aria-label="Revolutions">
          {site.revolutions.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${x.id}`}
              className={`tab ${i === active ? "on" : ""}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setActive((active + 1) % site.revolutions.length);
                if (e.key === "ArrowLeft") setActive((active + site.revolutions.length - 1) % site.revolutions.length);
              }}
            >
              {i === active && <motion.span layoutId="tabpill" className="pill" style={{ background: x.color }} />}
              <small>{x.no}</small>
              <b>{x.name}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            role="tabpanel"
            id={`panel-${r.id}`}
            aria-labelledby={`tab-${r.id}`}
            className="rev"
            style={{ ["--rev" as string]: r.color }}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -18 }}
            transition={{ duration: 0.4 }}
          >
            <div className="rev-media">
              <div className="photo rev-main">
                <Image src={main.src} alt={main.alt} width={main.w} height={main.h} sizes="(max-width: 820px) 90vw, 440px" />
              </div>
              <div className="photo rev-second">
                <Image src={second.src} alt={second.alt} width={second.w} height={second.h} sizes="(max-width: 820px) 45vw, 220px" />
              </div>
            </div>

            <div>
              <h3 className="rev-head">{r.headline}</h3>
              <p>{r.text}</p>
              <div className="card specs">
                <h4>{r.specsTitle}</h4>
                <dl>
                  {r.specs.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </div>
              <a className="btn" href="#signup">Get early access</a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
