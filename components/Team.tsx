import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function Team() {
  return (
    <section className="section" id="team">
      <Reveal className="wrap center">
        <p className="eyebrow">The team</p>
        <h2>Inventors, designers &amp; entrepreneurs</h2>
        <p className="narrow">
          We are a small team with one goal: make clean e-mobility something everyone can ride. Take a look at what we build.
        </p>
        <a className="btn btn-ghost" href={site.portfolio} target="_blank" rel="noopener noreferrer">View our portfolio</a>
      </Reveal>
    </section>
  );
}
