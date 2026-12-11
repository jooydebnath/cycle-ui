import Image from "next/image";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function Mission() {
  const m = site.mission;
  return (
    <section className="section mission dark" id="mission">
      <div className="earth" aria-hidden="true">
        <Image src="/img/earth.jpg" alt="" fill sizes="100vw" />
      </div>
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">Our mission</p>
          <h2 className="mission-title">{m.statement}</h2>
          <p className="narrow">{m.text}</p>
        </Reveal>

        <ul className="pillars">
          {m.pillars.map((p, i) => (
            <li key={p}>
              <Reveal delay={i * 0.07}>
                <div className="pillar"><span>{String(i + 1).padStart(2, "0")}</span>{p}</div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <blockquote className="quote">&ldquo;{m.quote}&rdquo;</blockquote>
        </Reveal>
      </div>
    </section>
  );
}
