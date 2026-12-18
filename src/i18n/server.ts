import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { languageCookie, type Locale, type Messages } from "./shared";
import en from "./server.en.json";
import fr from "./server.fr.json";
import clientEn from "./client.en.json";
import clientFr from "./client.fr.json";

export const getLocale = cache(async (): Promise<Locale> =>
  (await cookies()).get(languageCookie)?.value === "fr" ? "fr" : "en",
);

const server: Record<Locale, typeof en> = { en, fr };
const client: Record<Locale, Messages> = { en: clientEn, fr: clientFr };
export async function getMessages() {
  return server[await getLocale()];
}
export async function getClientMessages() {
  return client[await getLocale()];
}
export const getStudio = cache(async () =>
  (await getLocale()) === "fr"
    ? import("@/content/fr/studio")
    : import("@/content/studio"),
);
