/**
 * The Studio (/studio): everything Scott makes outside the case studies. Brought over from the old site
 * (humanbuiltai-site/studio, now v1.humanbuiltai.work) Dec 14, copy in Scott's own words from there.
 * Images: public/studio/. Lab pieces run in the playground at /lab/play?p=<slug> (static files in public/lab,
 * pieces in public/lab/pieces/<slug>.html). Icon sets: studio-icons.ts.
 */

export const studioIntro = {
  title: "Everything else I make.",
  lede: "Apps, brand identities and code experiments. The work that doesn’t fit in a case study but still shows how I think.",
};

export type StudioApp = {
  id: string;
  name: string;
  img: string;
  alt: string;
  tags: string;
  desc: string;
  links: { label: string; href: string }[];
  /** set true to take an app off the page */
  hidden?: boolean;
  beta?: boolean;
  /** hover light colour, same as the Work cards' `spot` */
  spot: string;
};

export const apps: StudioApp[] = [
  {
    id: "specs",
    name: "Specs",
    beta: true,
    spot: "#DDCCFD",
    img: "/studio/specs-cover.svg",
    alt: "Specs cover: art director glasses with brand assets in one lens and specs for AI in the other, over the line A brand kit for AI",
    tags: "Next.js · Claude API · Gemini image API · A2UI",
    desc: "Give it a small business’s messy brand files (a logo, a rough PDF, phone photos) and Specs turns them into a brand kit an AI agent can read. Then it uses that kit to art-direct Instagram posts, and every post explains its own design decisions.",
    links: [
      { label: "Try it with a demo brand", href: "https://specs.humanbuiltai.work/" },
      { label: "View on GitHub", href: "https://github.com/HandBuiltAI/specs" },
    ],
  },
  {
    id: "six-degrees",
    spot: "#FFE99D",
    name: "Six Degrees of Kevin Bacon",
    img: "/studio/app-six-degrees.webp",
    alt: "Six Degrees of Kevin Bacon in glowing retro letters beside a waving bobblehead on a bright blue and pink backdrop",
    tags: "Next.js · D3 · TMDB API",
    desc: "Pick any two actors and it traces the films that connect them, live from TMDB’s movie credits. The search starts from both actors at once and meets in the middle, so it finds a path in seconds without mapping all of Hollywood. Dressed as a 1996 homepage, guestbook included.",
    links: [{ label: "Play it", href: "https://sixdegreesof.netlify.app/" }],
  },
  {
    id: "pasty-patrol",
    name: "Pasty Patrol",
    spot: "#FFD9A0",
    img: "/studio/app-pasty-patrol.webp",
    alt: "Pasty Patrol: a cartoon pasty mascot with a magnifying glass beside the title, a search bar, a low-poly Bishop Baraga Shrine, and cards for pasty shops open now across the Upper Peninsula",
    tags: "Vanilla JS · three.js · Netlify Functions · NOAA data",
    desc: "Which pasty shops across the U.P. are open right now? Pasty Patrol checks 46 shops against their own local hours and time zones, sorts them by distance, and gets you a call, map or order link in one tap. Scout, the pasty with the magnifying glass, answers questions in plain U.P. English. The sky behind it follows live weather stations and the NOAA aurora forecast, and there’s a house pasty recipe built from notes on ten others.",
    links: [
      { label: "Find a pasty", href: "https://pastypatrol.com/" },
      { label: "View on GitHub", href: "https://github.com/HumanBuilt-AI/pasty-patrol" },
    ],
  },
];

export type Brand = {
  slug: string;
  name: string;
  kind: string;
  dot: string;
  desc: string;
  logoAlt: string;
  /** logo width as % of the stage */
  logoW: number;
  /** the identity pieces that unfold from behind the logo; geometry per piece lives in globals.css (.bu-<slug>-<n>) */
  pieces: { cls: string; src: string; alt: string }[];
};

export const brands: Brand[] = [
  {
    slug: "peacock-room",
    name: "The Peacock Room",
    kind: "Hospitality",
    dot: "#2ED3C6",
    desc: "A cocktail lounge identity built on a fanned peacock-feather mark.",
    logoAlt: "The Peacock Room logo",
    logoW: 44,
    pieces: [
      { cls: "peacock-room-1", src: "peacock-room-1.webp", alt: "Alley entrance with a peacock awning and patterned wall" },
      { cls: "peacock-room-2", src: "peacock-room-2.webp", alt: "Logo on black" },
      { cls: "peacock-room-3", src: "peacock-room-3.webp", alt: "Tagline: Feathers, funk, and fine spirits." },
      { cls: "peacock-room-4", src: "peacock-room-4.webp", alt: "Business card" },
      { cls: "peacock-room-5", src: "peacock-room-5.webp", alt: "Round hanging sign" },
      { cls: "peacock-room-6", src: "peacock-room-6.webp", alt: "Primary logo" },
      { cls: "peacock-room-7", src: "peacock-room-7.webp", alt: "Pencil sketches of the secondary marks" },
      { cls: "peacock-room-8", src: "peacock-room-8.webp", alt: "Martini with peacock pick" },
      { cls: "peacock-room-9", src: "peacock-room-9.webp", alt: "Peacock feather pattern" },
    ],
  },
  {
    slug: "minibar",
    name: "Minibar",
    kind: "Hospitality",
    dot: "#E85C9A",
    desc: "A small bar with a big welcome, and a rainbow underline that carries from sign to app icon.",
    logoAlt: "Minibar logo",
    logoW: 46,
    pieces: [
      { cls: "minibar-1", src: "minibar-v2-1.webp", alt: "Wordmark sketched over a construction grid on a tablet" },
      { cls: "minibar-2", src: "minibar-v2-2.webp", alt: "Warmly lit bar interior" },
      { cls: "minibar-3", src: "minibar-v2-3.webp", alt: "Primary wordmark" },
      { cls: "minibar-4", src: "minibar-v2-4.webp", alt: "Wordmark with rainbow underline on black" },
      { cls: "minibar-5", src: "minibar-v2-5.webp", alt: "Logo lockups and m app icon" },
      { cls: "minibar-6", src: "minibar-v2-6.webp", alt: "Tagline: A small bar with a big welcome" },
      { cls: "minibar-7", src: "minibar-v2-7.webp", alt: "Storefront sign" },
      { cls: "minibar-8", src: "minibar-v2-8.webp", alt: "Guest smiling with a martini at the bar" },
    ],
  },
  {
    slug: "jimcachey",
    name: "Jim Cachey Realty",
    kind: "Real estate",
    dot: "#C9A35B",
    desc: "Chicago homes, exceptional people. A fine-line skyline set inside an arched window.",
    logoAlt: "Jim Cachey Realty logo",
    logoW: 31,
    pieces: [
      { cls: "jimcachey-1", src: "jimcachey-v2-1.webp", alt: "Pencil sketch of the logo in a notebook" },
      { cls: "jimcachey-2", src: "jimcachey-v2-2.webp", alt: "Tagline: Chicago homes. Exceptional people." },
      { cls: "jimcachey-3", src: "jimcachey-v2-3.webp", alt: "Chicago lakefront and skyline at dusk" },
      { cls: "jimcachey-4", src: "jimcachey-v2-4.webp", alt: "Primary logo on cream" },
      { cls: "jimcachey-5", src: "jimcachey-v2-5.webp", alt: "Logo on deep green" },
      { cls: "jimcachey-6", src: "jimcachey-v2-6.webp", alt: "Logo lockups and app icon" },
      { cls: "jimcachey-7", src: "jimcachey-v2-7.webp", alt: "Business card on marble" },
      { cls: "jimcachey-8", src: "jimcachey-v2-8.webp", alt: "Sidewalk sign outside a limestone building" },
      { cls: "jimcachey-9", src: "jimcachey-v2-9.webp", alt: "Skyline arch pattern" },
    ],
  },
  {
    slug: "brockway",
    name: "Brockway Photography",
    kind: "Photography",
    dot: "#000",
    desc: "People, places, stories. A quiet serif wordmark that lets the photographs lead.",
    logoAlt: "Brockway Photography logo",
    logoW: 46,
    pieces: [
      { cls: "brockway-1", src: "brockway-v2-1.webp", alt: "Photo studio with lights and seamless backdrops" },
      { cls: "brockway-2", src: "brockway-v2-2.webp", alt: "Tagline: People. Places. Stories." },
      { cls: "brockway-3", src: "brockway-v2-3.webp", alt: "Enamel camera pin on a denim jacket" },
      { cls: "brockway-4", src: "brockway-v2-4.webp", alt: "Primary wordmark" },
      { cls: "brockway-5", src: "brockway-v2-5.webp", alt: "Wordmark on black" },
      { cls: "brockway-6", src: "brockway-v2-6.webp", alt: "Logo lockups and B app icon" },
      { cls: "brockway-7", src: "brockway-v2-7.webp", alt: "Wordmark spacing and clear-space grid" },
      { cls: "brockway-8", src: "brockway-v2-8.webp", alt: "Hanging sign on a brick storefront" },
      { cls: "brockway-9", src: "brockway-v2-9.webp", alt: "Film strip of Chicago photographs" },
    ],
  },
];

export type LabPiece = { slug: string; name: string; tags: string; alt: string; desc: string };

// Descriptions match public/lab/pieces/index.json (the playground shows the same text).
export const lab: LabPiece[] = [
  { slug: "lincoln-park", name: "Lincoln Park miniature", tags: "Three.js \u00b7 WebGL \u00b7 JS", alt: "A spring miniature of South Pond with a wooden pavilion, a footbridge and the apartments along Lincoln Park West", desc: "Follow a family of geese around South Pond in Chicago. Orbit the park, step down to the boardwalk or switch on the lights along Lincoln Park West." },
  { slug: "pictured-rocks", name: "Pictured Rocks miniature", tags: "Three.js \u00b7 WebGL \u00b7 JS", alt: "A miniature sandstone arch on Lake Superior with two kayaks, a waterfall and a forest in fall color", desc: "Two kayaks round the sandstone arch at Lovers Leap on Lake Superior. Orbit this miniature of Michigan’s Upper Peninsula, come down to the waterline, or switch to night to catch the northern lights." },
  { slug: "wicker-park", name: "Wicker Park after the rain", tags: "Three.js \u00b7 WebGL \u00b7 JS", alt: "A 3D miniature of Wicker Park at night: brick buildings, wet streets and a Blue Line train pulling into Damen station", desc: "A blue-hour miniature of Chicago’s Damen Blue Line stop, built in three.js. A train pulls into the station on a loop over wet, reflective streets. Switch between the overview and a street-level view, and turn on the train sound. The Flat Iron Arts Building and the Robey are stylized, not surveyed." },
  { slug: "east-village", name: "East Village miniature", tags: "Three.js \u00b7 WebGL \u00b7 JS", alt: "A floating 3D miniature of an East Village block with brick walk-ups, yellow cabs and Tompkins Square Park", desc: "A floating miniature of the East Village around Avenue A and Tompkins Square Park, built in three.js. Drag to orbit, then turn on night, rain and wind and set how strong each one is. Cabs, cyclists and dog walkers keep moving until you pause them. Interpretive geography, not a surveyed map." },
  { slug: "monster-jam", name: "Little Monster Jams", tags: "SVG \u00b7 CSS \u00b7 JS", alt: "Little Monster Jams: an animated monster typing on a neon laptop", desc: "The monster from my old homepage: one inline SVG where every ear, paw, blink and floating note loops on its own CSS animation. Ported from a GSAP timeline. A little JS adds pause and tempo controls." },
  { slug: "humanbuiltai-letters", name: "HumanBuiltAI letters", tags: "GSAP \u00b7 SVG \u00b7 JS", alt: "HumanBuiltAI spelled in colorful geometric letters", desc: "Each letter is built from a few flat SVG shapes, and GSAP gives every piece its own short timeline, so it drops, spins or springs into place with bounce and back easing. Hover or tap a letter to replay it, or hit replay for a new color palette." },
  { slug: "webgl-flowers", name: "WebGL flowers", tags: "WebGL \u00b7 GLSL \u00b7 JS", alt: "Soft painted flowers growing on a white canvas", desc: "Click anywhere and a flower grows up from the bottom of the canvas. A three.js fragment shader paints each frame on top of the last one, so stems, petals and color build up as they bloom. Freeze to stop the drawing." },
  { slug: "dot-field", name: "Ripple dot field", tags: "WebGL \u00b7 JS", alt: "A field of small dots rippling where the cursor passed", desc: "Thousands of dots on a spring grid. Move your cursor through them and the wave spreads out and settles." },
  { slug: "tilted-cards", name: "Scroll-driven tilted cards", tags: "CSS", alt: "A fan of tilted instant photos", desc: "Scroll and a stack of instant photos fans out, each card at a slightly random angle. Pure CSS. Original photography by Scott Galetto." },
];

export const video = {
  id: "shining",
  name: "The Shining homage",
  tags: "Remotion · GSAP · SVG",
  src: "/studio/video/shining-homage.mp4",
  poster: "/studio/video/shining-homage-poster.webp",
  label: "Neon line drawing of the Overlook: the hex carpet, a glide down the corridor to the twins, the hedge maze, the lobby and the elevator doors",
  desc: "A 37-second tribute to Kubrick’s film, drawn entirely in neon line work: the hex carpet, a glide down the corridor to the twins, the hedge maze, the lobby and the elevator.",
  note: "Motion pieces made in code: every frame is drawn with SVG and React, timed with GSAP and rendered to video.",
};
