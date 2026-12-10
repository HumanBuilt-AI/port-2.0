/**
 * The six case studies. Card copy comes from humanbuiltai.work.
 * Home-page card art lives at `/work/<slug>/card.svg` (4:3, simplified from the case page header art).
 * The study `name` is laid over the top of the art as HTML.
 * The client logo (`/work/<slug>/logo.svg`, dark version for the light card) sits in the bottom-right corner;
 * `logoW` is its width as a % of the card, tuned per logo so they carry similar visual weight.
 * The interior page content for each study lives in `src/content/case-pages.ts`.
 */
export type Study = {
  slug: string;
  name: string;
  num: string;
  tags: string;
  title: string;
  blurb: string;
  logoW: number;
  /** Hover spotlight tint (React Bits SpotlightCard): the card art's main fill, multiplied over the art. */
  spot: string;
  /** The case page result highlight colour (the underline under "Result"); one palette colour per study. */
  role: string;
  /** Hidden studies keep their files but drop off the site (grid, case page, nav). */
  hidden?: boolean;
};

const allStudies: Study[] = [
  {
    slug: "specs",
    hidden: true, // Nov 27: hidden until the app works the right way; it will get a new case study.
    name: "Specs",
    num: "01",
    tags: "AI product · Brand systems",
    title: "A brand kit for AI.",
    blurb:
      "My own app turns a small business’s messy logo, PDFs and photos into a kit AI can follow, then art-directs on-brand posts that explain their choices.",
    logoW: 21,
    spot: "#FFE99D",
    role: "#FEE68C",
  },
  {
    slug: "aon-horizon",
    name: "Aon / Horizon",
    num: "02",
    tags: "Product design · Data viz · AI",
    title: "Complex data, made explorable.",
    blurb:
      "A climate-risk visualizer rebuilt around the questions people bring to it, with a conversational layer for asking the data.",
    logoW: 16,
    spot: "#DDCCFD",
    role: "#FF8970",
  },
  {
    slug: "chipotle-raincheck",
    name: "Chipotle / RAINCHECK",
    num: "03",
    tags: "SMS · Mobile Wallet · Animation",
    title: "A closed door, turned into a free burrito.",
    blurb: "The text-to-Wallet campaign that drew 5.3 million requests in about five hours.",
    logoW: 13,
    spot: "#DDCCFD",
    role: "#FEE68C",
  },
  {
    slug: "creditninja",
    name: "CreditNinja",
    num: "04",
    tags: "UX · Conversational form",
    title: "A 15-minute form, now under five.",
    blurb: "A loan eligibility flow redesigned as a conversation, with a 40% lift in completion.",
    logoW: 19,
    spot: "#FFE99D",
    role: "#FDD5DD",
  },
  {
    slug: "sauza-lasso",
    name: "Sauza / Lasso Up With A Cowboy",
    num: "05",
    tags: "Interactive kiosk · Game",
    title: "One throw, two screens.",
    blurb:
      "A phone-to-iPad in-store game that won a Verizon Partner Innovation Award for its use of WebSockets.",
    logoW: 12,
    spot: "#DDCCFD",
    role: "#DCF26A",
  },
  {
    slug: "verizon-indycar",
    name: "Verizon / IndyCar",
    num: "06",
    tags: "Mobile web · VR",
    title: "Race day, in fans’ hands.",
    blurb:
      "A mobile web and VR activation that lifted engagement with Ways to Win by 124% over the prior year.",
    logoW: 20,
    spot: "#DDCCFD",
    role: "#D4BEFC",
  },
];

/** The studies on the site, numbered in order after hidden ones drop out. */
export const studies: Study[] = allStudies
  .filter((s) => !s.hidden)
  .map((s, i) => ({ ...s, num: String(i + 1).padStart(2, "0") }));
