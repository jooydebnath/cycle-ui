"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/config";

const links = [
  { href: "#mission", label: "Mission" },
  { href: "#revolutions", label: "Revolutions" },
  { href: "#how", label: "How it works" },
  { href: "#videos", label: "Videos" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label={`${site.name} home`}>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="62 20" strokeLinecap="round" />
          <path d="M17.5 7 11 17h5l-1.5 8L21 15h-5z" fill="currentColor" />
        </svg>
        <span>{site.name}</span>
      </a>

      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>

      <nav aria-label="Primary" className={open ? "open" : ""}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a className="btn btn-sm" href="#signup" onClick={() => setOpen(false)}>Get early access</a>
      </nav>
    </header>
  );
}
