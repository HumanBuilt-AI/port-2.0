import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// Schibsted Grotesk (Google Fonts, SIL OFL): one variable file, weights 400-900, Latin subset only.
// next/font downloads it at build time and serves it from our own domain, so there is no request to Google.
const sans = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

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
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
