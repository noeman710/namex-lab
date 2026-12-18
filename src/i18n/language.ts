"use server";

import { cookies } from "next/headers";
import { languageCookie, locales, type Locale } from "./shared";

export async function setLanguage(locale: Locale) {
  if (!locales.includes(locale)) throw new Error("Invalid locale");
  (await cookies()).set(languageCookie, locale, {
    path: "/",
    maxAge: 365 * 24 * 60 * 60,
    sameSite: "lax",
    httpOnly: true,
  });
}
