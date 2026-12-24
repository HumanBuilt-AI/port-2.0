import { isUnlocked, readImage, readPreview } from "@/lib/preview";

/** mockup-0, screen-0 and so on, served only to a visitor who has typed the password. */
export async function GET(_: Request, { params }: RouteContext<"/preview/img/[name]">) {
  const gone = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "private, no-store" } });
  if (!(await isUnlocked())) return gone();
  const m = (await params).name.match(/^(mockup|screen)-(\d{1,2})$/);
  if (!m || Number(m[2]) >= (await readPreview()).screens.length) return gone();
  const image = await readImage(m[1] as "mockup" | "screen", Number(m[2]));
  return new Response(new Uint8Array(image), {
    // kept in the visitor's own browser only; the ?v= in the address changes when the picture does
    headers: { "Content-Type": "image/webp", "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex" },
  });
}
