"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PREVIEW_COOKIE, sessionFor } from "@/lib/preview";

export type UnlockState = { wrong: boolean };

export async function unlock(_: UnlockState, form: FormData): Promise<UnlockState> {
  const session = sessionFor(String(form.get("password") ?? "").trim());
  if (!session) {
    // slows down guessing
    await new Promise((r) => setTimeout(r, 800));
    return { wrong: true };
  }
  (await cookies()).set(PREVIEW_COOKIE, session, {
    path: "/preview",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/preview");
}
