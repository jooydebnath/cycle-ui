import { site } from "@/lib/config";

// Pure CSS marquee: the list is repeated so the loop is seamless.
export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {items.map((t, i) => (
          <span key={i}>{t}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}
