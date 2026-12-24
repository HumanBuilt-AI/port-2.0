# Port 2.0

An alternative, story-driven version of Scott Galetto's portfolio ([humanbuiltai.work](https://humanbuiltai.work)). It runs alongside the original site, not in place of it.

The page is a vertical scroll story. Some sections pin in place while a drawing or change plays out, then release.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Section order | `src/app/page.tsx` |
| Sections and their copy | `src/components/` (one file per section: `Hero`, `flow/FlowSection`, `BrandSection`, `SpecsSection`, `WorkSection`, `NotesSection`, `ContactSection`; menu in `SiteIndex`, sticky bar in `StickyBar`, product sheets in `WorkSheets`) |
| Colours, type scale, section styles | `src/app/globals.css` (base tokens at the top; the mono editorial look and the `--pop` accent are in the override block near the end) |
| Fonts (SF Pro Display / Text) | `src/app/fonts/`, loaded in `src/app/layout.tsx` |
| Scroll animation (hero, flow, brand demo, sticky bar) | `src/lib/story-motion.js`, started by `StoryMotion` |
| Storyboard art (traced SVG) | `src/components/flow/scene.ts` (generated, do not hand-edit) |
| Gold robot logo (WebGL) | `src/lib/robot.js` |
| The Alibi photo | `public/alibi/room.jpg` |

The page was ported from the HTML prototype (`prototypes/story-sf4.src.html` in the project files), so the markup, styles and motion match it one to one. GSAP 3.13 and ScrollTrigger drive the storyboard flow.

### How the motion works

Pinned sections are a tall `<section className="pin">` with a sticky `.stage` inside. `story-motion.js` reads scroll progress through each one and writes styles straight to the DOM, so React never re-renders on scroll. Make a section hold longer by raising its height in `globals.css`.

With reduced motion turned on, nothing pins, every section shows its finished state, and the robot stays still.

## Client preview page

`/preview` is a private page that shows one app's screens in desktop and iPhone mockups, on React Bits' Liquid Drag. Nothing links to it, search engines are told to skip it, and both the page and its images need a password.

This repo is public, so the screens and their captions are stored encrypted in `src/preview-pack/`. Two Netlify environment variables run it:

- `PREVIEW_PASSWORD`: what the client types. Change it any time, then redeploy. Everyone is asked again.
- `PREVIEW_KEY`: decrypts the screens (64 hex characters).

To swap what it features:

1. `PREVIEW_KEY=... npm run preview:unpack` writes the current screens and `preview.json` to `preview-src/` (git-ignored).
2. Replace the `.webp` files and edit `preview.json`: title, intro, and a list of screens in page order, each `desktop` or `phone` with a stage colour (`background`). Leave browser bars out of the images, since the frames draw their own.
3. `PREVIEW_KEY=... npm run preview:pack` draws the mockups (`scripts/preview-frames.html`, needs Playwright) and encrypts everything. Then commit `src/preview-pack/`.

## Working agreement

- One small PR per section or idea. Each PR gets a Netlify deploy preview to review.
- Copy lives next to its markup in each section component.
