/**
 * Site analytics: Umami Cloud (cookie-free, no consent banner needed, free Hobby plan).
 *
 * UMAMI_WEBSITE_ID is the "Website ID" from Umami > Settings > Websites. It is public (it ships in the page
 * anyway), so it lives here rather than in a secret. Empty string = no analytics script at all.
 * NEXT_PUBLIC_UMAMI_WEBSITE_ID, if set in Netlify, wins over the value below.
 *
 * TRACK_DOMAINS: Umami only records visits on these hostnames, so Netlify previews and localhost never
 * pollute the numbers. Visit any page with ?notrack once to stop counting your own browser (?track undoes it).
 */
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "";
export const UMAMI_SRC = "https://cloud.umami.is/script.js";
export const TRACK_DOMAINS = "humanbuiltai.work,www.humanbuiltai.work";
