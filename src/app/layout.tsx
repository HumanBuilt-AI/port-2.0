import type { Metadata, Viewport } from "next";
import { Archivo_Narrow, Courier_Prime, Funnel_Display, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";

// Funnel Display for headings and Host Grotesk for body and UI (both Google Fonts, SIL OFL, variable 300-800,
// Latin subset). next/font downloads them at build time and serves them from our own domain.
const display = Funnel_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const text = Host_Grotesk({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
});

// Late Plate, the made-up delivery app in The Brief: its own type, loaded only when that screen shows (no preload).
const lpHead = Archivo_Narrow({ variable: "--font-lp", subsets: ["latin"], weight: "700", display: "swap", preload: false });
const lpMono = Courier_Prime({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"], display: "swap", preload: false });

export const metadata: Metadata = {
  title: "Scott Galetto, AI-fluent design technologist",
  description:
    "Scott Galetto helps teams figure out what to build, then brings it to life through design, prototyping, and AI.",
  // the design is light only: ask dark-mode extensions (Dark Reader and others that read these) to leave it alone
  other: { "darkreader-lock": "true" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#FAFAF8",
  colorScheme: "only light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${lpHead.variable} ${lpMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
