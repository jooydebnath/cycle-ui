import type { Metadata, Viewport } from "next";
import { Inter, DM_Sans } from "next/font/google";
import { site } from "@/lib/config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const grotesk = DM_Sans({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700"] });

export const metadata: Metadata = {
  title: `${site.name} – ${site.tagline}`,
  description: site.description,
  openGraph: { title: `${site.name} – ${site.tagline}`, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#f7faf3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
