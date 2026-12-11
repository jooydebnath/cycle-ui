// All site copy lives here so it can change without touching components.
// Source: the public "Cycling Batteries Corporation — The Emobility Revolution" essay (v3).
// Deliberately NOT used: anything from the confidential investor deck (raise, use of funds, partner list).
export const site = {
  name: "Cycling Batteries",
  legalName: "Cycling Batteries Corporation",
  tagline: "The Emobility Revolution",
  description:
    "Cool Earth Fast. Cycling Batteries builds FaZtBatts fast-charging e-bike batteries, the COMBO battery-and-charger, and SolaRose off-grid solar charging.",
  // Set NEXT_PUBLIC_LAUNCH_DATE (ISO, e.g. 2027-03-01T00:00:00Z) in .env.local to show a countdown.
  launchDate: process.env.NEXT_PUBLIC_LAUNCH_DATE ?? "",
  portfolio: "http://cbc.tetramentechnologies.com",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/CYCLINGBATTERIES/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cycling-batteries" },
    { label: "YouTube", href: "https://www.youtube.com/playlist?list=PL7IdyyA9sAPBHPCEfbsIKZVuXjxojfSWK" },
  ],
  marquee: ["Cool Earth Fast", "FaZtBatts", "COMBO", "VIR", "SolaRose", "E-Mobility", "Pollution-free", "Off-grid"],

  mission: {
    statement: "Cool Earth Fast. Nothing is more important.",
    text: "We aim for net-zero, pollution-free, off-grid and on-grid, 100% renewable, affordable transport at scale. FaZt charging speed and deployment, plus VIR, virtually infinite range, for anyone with sunshine and enthusiasm.",
    pillars: [
      "Self-assembled and self-operated by the people using it",
      "Transport power to the people, by the people, for the people",
      "High-speed FaZt charging that is safe, smart and forever",
      "Affordable for everyone, with virtually infinite range",
      "A 100% lifetime, circular product approach that leaves no trace",
      "Pollution-free, and designed to repair the world",
    ],
    quote: "Though it may seem impossible, it remains necessary.",
  },

  stats: [
    { value: 12, prefix: "<", suffix: " min", label: "FaZt charge time, cafe-scale top-ups" },
    { value: 400, prefix: "", suffix: "M+", label: "e-bikes on the road worldwide" },
    { value: 14, prefix: "", suffix: "%+", label: "yearly growth of the e-bike market" },
  ],
  statsNote: "Company figures from the Cycling Batteries essay.",

  revolutions: [
    {
      id: "faztbatts",
      images: [{ src: "/img/faztbatt.jpg", alt: "FaZtBatt prototype v3.4 held in a hand", w: 385, h: 320 }, { src: "/img/cafe.jpg", alt: "A scooter charging at a cafe kiosk", w: 415, h: 492 }],
      no: "Revolution 1",
      name: "FaZtBatts",
      color: "#2f6bdc",
      headline: "Hours become minutes.",
      text: "A FaZtBatt charges in twelve minutes or less, in the time it takes to drink a coffee. It is small enough for a cargo-pants pocket and tough enough for a delivery rider's pannier. Sold as Ebike Power as a Service: cheaper, safer and FaZtER than an unmanaged battery.",
      specsTitle: "Prototype v3.4 specifications",
      specs: [
        ["Charge time", "Under 12 minutes"],
        ["Weight", "About 2 kg"],
        ["Voltage / current", "48 V, 5 A nominal"],
        ["Range per charge", "8–15 miles"],
        ["Chemistry", "FaZt LiPo prismatic, engineered for safety"],
        ["Cycle life", "About 1,500 cycles"],
        ["Compatibility", "Universal, works with 48 V e-bikes"],
        ["Smarts", "Advanced BMS and the FaZt App"],
      ],
    },
    {
      id: "combo",
      images: [{ src: "/img/combo-bag.jpg", alt: "COMBO battery and charger in a classic bike bag", w: 380, h: 272 }, { src: "/img/charger-bag.jpg", alt: "FaZtCharger bag, 56.8V 25A", w: 1222, h: 1671 }],
      no: "Revolution 2",
      name: "COMBO & VIR",
      color: "#a424ca",
      headline: "Every plug becomes a charge point.",
      text: "COMBO pairs a FaZtBatt with a portable charger in one bag-sized unit. The charger travels with the rider, so any wall outlet, cafe socket or workplace plug extends your range. That is VIR: Virtually Infinite Range. It replaces range anxiety with outlet awareness.",
      specsTitle: "What VIR delivers",
      specs: [
        ["Charges from", "Any standard plug socket"],
        ["Works with", "48 V e-bikes, 450M+ already on the road"],
        ["Charge rate", "About 1 mile of range per minute (company figure)"],
        ["FaZt Inside", "OEM programme to build COMBO into e-bikes"],
      ],
    },
    {
      id: "solarose",
      images: [{ src: "/img/solar-funnel.jpg", alt: "FaZtBatt eSolar Funnel canopy over e-bikes", w: 405, h: 396 }, { src: "/img/eforest.jpg", alt: "Eparasol SolaFaZt EForest in a city plaza", w: 1284, h: 1287 }],
      no: "Revolution 3",
      name: "SolaRose",
      color: "#e76f1a",
      headline: "Sunshine charging, delivered in a box.",
      text: "SolaRose is a 24/7 solar charging station for FaZtBatt e-bikes. It ships flat-packed, goes up in about thirty minutes, and scales with the operator's budget. At scale, Eparasol SolaFaZt units form an EForest: a canopy of solar parasols across plazas and bike parking.",
      specsTitle: "SolaRose at a glance",
      specs: [
        ["Delivery", "Flat-packed in a box, portable"],
        ["Setup", "About 30 minutes to erect"],
        ["Daily output", "Up to 60 charged e-bikes per unit per day, depending on storage size"],
        ["Grid", "Off-grid, solar powered"],
      ],
    },
  ],

  audiences: [
    { icon: "🛵", title: "Riders", text: "Top up in the time it takes to drink a coffee. Ebike Power as a Service keeps the battery affordable, safe and managed." },
    { icon: "🏭", title: "E-bike makers", text: "FaZt Inside: a brand-inside-a-brand programme that builds a FaZtBatt and COMBO charger into your own e-bikes." },
    { icon: "🌍", title: "Communities", text: "SolaRose and EForest solar canopies bring charging to plazas, bike parking and places without a reliable grid." },
  ],

  steps: [
    { icon: "⚡", title: "Charge in minutes", text: "A FaZtBatt fills in twelve minutes or less, in the time it takes to drink a coffee at the cafe next door." },
    { icon: "🎒", title: "Carry your charger", text: "COMBO puts the battery and the charger in one bag-sized unit that travels with the rider." },
    { icon: "🔌", title: "Plug in anywhere", text: "Any standard outlet becomes a FaZt charge point, at about one mile of range per minute (company figure)." },
    { icon: "☀", title: "Go off-grid with sun", text: "SolaRose solar stations charge up to 60 e-bikes a day where there is sunshine and no grid." },
  ],

  faqs: [
    { q: "What is a FaZtBatt?", a: "A small, light e-bike battery that charges in twelve minutes or less. The v3.4 prototype is about 2 kg, 48 V, with 8–15 miles of range per charge and a rated life of about 1,500 cycles." },
    { q: "What is VIR?", a: "Virtually Infinite Range. Instead of chasing ever bigger battery packs, COMBO lets the rider carry a charger and top up at any outlet, so range stops being a planning problem." },
    { q: "Which e-bikes does it work with?", a: "FaZtBatts are designed to be universal for 48 V e-bikes, so you can keep the bike you already own." },
    { q: "What is COMBO?", a: "The all-in-one COMBination of a FaZtBatt and a charger, in a single bag-sized unit. Plug it into any standard socket and charge." },
    { q: "What is FaZt Inside?", a: "A brand-inside-a-brand programme for e-bike makers. They build a FaZtBatt and COMBO charger system into their own e-bikes and carry the FaZt Inside mark." },
    { q: "What are SolaRose and EForest?", a: "SolaRose is a flat-packed solar charging station that goes up in about thirty minutes. Many Eparasol SolaFaZt units together form an EForest, a canopy of solar parasols over a plaza or bike parking." },
    { q: "What is Ebike Power as a Service?", a: "A subscription way to get a FaZtBatt, so riders pay for capability instead of buying an unmanaged battery outright." },
    { q: "When can I get one?", a: "A launch date has not been announced yet. Join the early-access list below and we will tell you first." },
  ],

  gallery: [
    { src: "/img/fazt-inside.jpg", alt: "E-bike with FaZt Inside badge", cap: "FaZt Inside: plugs in anywhere, about 20 miles of range in 20 minutes", cls: "g-tall" },
    { src: "/img/eforest.jpg", alt: "EForest of solar parasols", cap: "EForest: Eparasol SolaFaZt, about 60 e-bikes per parasol per day", cls: "g-big" },
    { src: "/img/cafe.jpg", alt: "Scooter charging at a cafe", cap: "Charge in a cafe, faster than you drink a coffee", cls: "" },
    { src: "/img/charger-bag.jpg", alt: "FaZtCharger bag", cap: "FaZtCharger Bag, 56.8 V / 25 A", cls: "" },
  ],
  features: { src: "/img/features.jpg", alt: "FaZtBatt feature badges: fast charging, pocket size, multiple charging locations, advanced BMS, fireproof chemistry, anti-theft" },

  videos: [
    { id: "1200644976", title: "How fast is FAZT?", src: "https://player.vimeo.com/video/1200644976?dnt=1", href: "https://vimeo.com/1200644976" },
    { id: "1202066021", title: "Our mission: Cool Earth Fast", src: "https://player.vimeo.com/video/1202066021?dnt=1", href: "https://vimeo.com/1202066021" },
  ],
  playlist: {
    title: "Cool Earth Fast: the playlist",
    href: "https://www.youtube.com/playlist?list=PL7IdyyA9sAPBHPCEfbsIKZVuXjxojfSWK",
  },
};
