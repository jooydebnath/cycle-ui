import Image from "next/image";
import { site } from "@/lib/config";
import Reveal from "./Reveal";

// Vimeo refused to embed these videos (HTTP 401), so each one is a poster card that opens Vimeo.
// To embed them instead, allow embedding for this domain in the Vimeo video's privacy settings.
const posters = ["/img/cafe.jpg", "/img/earth.jpg"];

export default function Videos() {
  return (
    <section className="section" id="videos">
      <div className="wrap">
        <Reveal className="center">
          <p className="eyebrow">See it in action</p>
          <h2>Watch the revolution</h2>
        </Reveal>

        <div className="videos">
          {site.videos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.12}>
              <a className="vcard" href={v.href} target="_blank" rel="noopener noreferrer">
                <Image src={posters[i % posters.length]} alt="" fill sizes="(max-width: 820px) 90vw, 560px" />
                <span className="vshade" aria-hidden="true" />
                <span className="play big" aria-hidden="true">▶</span>
                <span className="vtitle">
                  <small>Watch on Vimeo</small>
                  {v.title}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a className="playlist" href={site.playlist.href} target="_blank" rel="noopener noreferrer">
            <span className="play" aria-hidden="true">▶</span>
            <span>
              <b>{site.playlist.title}</b>
              <small>Short videos explaining the mission, on YouTube</small>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
