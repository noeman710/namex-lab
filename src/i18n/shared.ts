import type messages from "./client.en.json";

export type Messages = typeof messages;
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const languageCookie = "namexlab-language";
