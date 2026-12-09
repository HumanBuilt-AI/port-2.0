/**
 * One place for custom analytics events. Calls Umami when its script is loaded; queues a few events if it
 * is still loading (it loads lazily, after the page is idle). Add ?debug-analytics to any URL to log every
 * event to the console instead of hunting for it in the dashboard.
 */
type Data = Record<string, string | number | boolean>;
type Umami = { track: (name: string, data?: Data) => void };

const queue: [string, Data | undefined][] = [];
let flushing = false;

function umami(): Umami | undefined {
  return (window as unknown as { umami?: Umami }).umami;
}

function debug(): boolean {
  try {
    return location.search.includes("debug-analytics") || sessionStorage.getItem("hb-debug-analytics") === "1";
  } catch {
    return false;
  }
}

function flush() {
  const u = umami();
  if (!u) {
    if (!flushing) {
      flushing = true;
      // retry for ~20s while the lazy script arrives, then give up quietly
      let tries = 0;
      const id = window.setInterval(() => {
        tries++;
        if (umami() || tries > 40) {
          window.clearInterval(id);
          flushing = false;
          if (umami()) flush();
          else queue.length = 0;
        }
      }, 500);
    }
    return;
  }
  while (queue.length) {
    const [n, d] = queue.shift()!;
    u.track(n, d);
  }
}

export function track(name: string, data?: Data) {
  if (typeof window === "undefined") return;
  if (debug()) console.info("[analytics]", name, data ?? "");
  if (queue.length < 30) queue.push([name, data]);
  flush();
}

export function setDebug() {
  try {
    if (location.search.includes("debug-analytics")) sessionStorage.setItem("hb-debug-analytics", "1");
  } catch {}
}
