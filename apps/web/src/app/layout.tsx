import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Attune — Friends & dating for neurodivergent connection",
  description:
    "Find friends or romance matched on social wants, sensory needs, and communication — not neurotypical scripts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        {/*
          THESIS: Needs-fit connection over swipe theater — sage field, teal signal, display brand first.
          OWN-WORLD: Soft sage grounds, teal committed accent, Newsreader display + Figtree body, glassy panels, pill CTAs.
          STORY: Visitor knows Attune matches on sensory/comms/energy, then joins or operates Discover → Plus.
          FIRST VIEWPORT: Full-bleed atmospheric hero; Attune as hero type; one line; Start matching + login.
          FORM: Incumbent Attune craft elevation (code-led; seed n/a — established world).
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
        */}
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
