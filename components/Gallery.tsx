import Image from "next/image";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">In the wild</p>
          <h2>From the pocket to the plaza</h2>
        </Reveal>

        <div className="bento">
          {site.gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.08} className={`tile ${g.cls}`}>
              <figure className="photo">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 820px) 90vw, 33vw" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <figure className="features">
            <Image src={site.features.src} alt={site.features.alt} width={2000} height={473} sizes="(max-width: 1060px) 95vw, 1030px" />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
