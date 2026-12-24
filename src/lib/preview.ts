import { createDecipheriv, createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";

/**
 * Server side of the client preview page (/preview). The screens and their words are stored encrypted
 * (scripts/preview.mjs) because the repo is public, and are only decrypted for a visitor with the password.
 * PREVIEW_KEY decrypts, PREVIEW_PASSWORD is what the client types. Changing the password signs everyone out.
 */
export type PreviewScreen = {
  file: string;
  device: "desktop" | "phone";
  title: string;
  note?: string;
  alt: string;
  /** address shown in the browser bar */
  url: string;
  /** browser bar colour, and whether what sits on it is dark or light (used when the frame is drawn) */
  bar: string;
  ink: "dark" | "light";
  /** stage colour behind the mockup */
  background: string;
  /** changes with the picture */
  v: string;
};
export type Preview = { title: string; intro: string; screens: PreviewScreen[] };

export const PREVIEW_COOKIE = "hb_preview";

function secrets() {
  const key = Buffer.from(process.env.PREVIEW_KEY ?? "", "hex");
  const password = process.env.PREVIEW_PASSWORD;
  return key.length === 32 && password ? { key, password } : null;
}

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/** The session cookie's value if the password is right, otherwise null. */
export function sessionFor(typed: string): string | null {
  const s = secrets();
  if (!s || !same(typed, s.password)) return null;
  return createHmac("sha256", s.key).update(`session:${s.password}`).digest("hex");
}

export async function isUnlocked(): Promise<boolean> {
  const got = (await cookies()).get(PREVIEW_COOKIE)?.value;
  const s = secrets();
  const want = s && sessionFor(s.password);
  return Boolean(got && want && same(got, want));
}

async function open(name: string): Promise<Buffer> {
  const s = secrets();
  if (!s) throw new Error("PREVIEW_KEY or PREVIEW_PASSWORD is not set");
  const buf = await readFile(join(process.cwd(), "src/preview-pack", `${name}.enc`));
  const d = createDecipheriv("aes-256-gcm", s.key, buf.subarray(0, 12), { authTagLength: 16 });
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}

// Call these only after isUnlocked().
export const readPreview = async (): Promise<Preview> => JSON.parse((await open("manifest")).toString());
export const readImage = (kind: "mockup" | "screen", index: number) => open(`${kind}-${index}`);
