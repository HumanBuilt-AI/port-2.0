/**
 * Live apps (Dec 21): Scott's two shipped, public apps. Not case studies (no client, no story page)
 * and not Studio pieces (those are experiments). Each card loops Scott's own promo reel
 * (public/up/<slug>-540.mp4, 9:16, no sound) and opens the real app in a new tab.
 * Build notes come from each app's public repo; keep claims to what the code shows.
 * Don't add build-time or usage numbers until Scott confirms them.
 */
export type LiveApp = {
  slug: string;
  name: string;
  kind: string;
  title: string;
  blurb: string;
  url: string;
  host: string;
  repo: string;
  tags: string;
  built: string[];
  /** The app's own logo for the card header: a full lockup image, or a mark beside the name set in the app's font. */
  logo: { src: string; w: number; h: number; lockup: boolean };
  /** Accent for the click spark and the open button; taken from the app's own palette. */
  accent: string;
};

export const liveApps: LiveApp[] = [
  {
    slug: "driftline",
    name: "Driftline",
    kind: "Snow map",
    title: "How much snow did you get?",
    blurb:
      "A 3D snow map. See what fell nearby over the last day, replay it hour by hour and check this winter against last. Shake your phone and your neighborhood turns into a snow globe.",
    url: "https://driftline-lilac.vercel.app",
    host: "driftline-lilac.vercel.app",
    repo: "https://github.com/HumanBuilt-AI/Driftline",
    tags: "three.js · Open-Meteo · Vercel",
    built: [
      "Plain JavaScript and Vite, with three.js drawing the terrain, the buildings and the snow globe.",
      "Weather from Open-Meteo at 17 points around you, blended between them. Elevation from AWS Terrain Tiles, streets and buildings from OpenStreetMap.",
      "A small server function reads the Keweenaw County snow report, so the U.P. gauge stays current.",
      "Phone motion, pinch and rotate, keyboard controls and reduced motion all work. Your location is never stored.",
    ],
    logo: { src: "/up/logos/driftline.svg", w: 642, h: 128, lockup: true },
    accent: "#163986",
  },
  {
    slug: "pasty-patrol",
    name: "Pasty Patrol",
    kind: "Pasty finder",
    title: "Where da pasties at, eh?",
    blurb:
      "46 pasty shops across Michigan’s Upper Peninsula, with who’s open right now and how far away. The sky behind it matches the real one, snow and northern lights included.",
    url: "https://pastypatrol.com",
    host: "pastypatrol.com",
    repo: "https://github.com/HumanBuilt-AI/pasty-patrol",
    tags: "three.js · NOAA · Netlify",
    built: [
      "Plain JavaScript. The sky is drawn live from ten U.P. weather stations and NOAA’s aurora forecast.",
      "Ten U.P. landmarks built as little 3D dioramas in code, from the Mackinac Bridge to the Black Rocks.",
      "Ask Scout answers from the shop listings only. If it can’t check something, like prices, it tells you to call the shop.",
      "Hours, distances and searches are worked out on your phone. Nothing about you is saved.",
    ],
    logo: { src: "/up/logos/pasty-patrol-mascot.svg", w: 220, h: 213, lockup: false },
    accent: "#124337",
  },
];
