/** Opens the full-screen reel player (ReelPlayer listens). Sent synchronously, so the click still counts for sound. */
export const REEL_OPEN = "hb:reel";
export const openReel = () => window.dispatchEvent(new Event(REEL_OPEN));
