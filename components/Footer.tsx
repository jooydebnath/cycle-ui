import Image from "next/image";
import { site } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap foot">
        <div className="foot-brand">
          <Image className="foot-logo" src="/img/logo.jpg" alt="Cycling Batteries, Emobility Revolution" width={1284} height={479} sizes="180px" />
          <span>© {new Date().getFullYear()} {site.legalName}</span>
        </div>
        <nav aria-label="Social">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
