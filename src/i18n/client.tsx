"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale, Messages } from "./shared";

const Language = createContext<Locale>("en");
const Copy = createContext<Messages | null>(null);

export function LanguageProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  return (
    <Language value={locale}>
      <Copy value={messages}>{children}</Copy>
    </Language>
  );
}

export function useLocale() {
  return useContext(Language);
}
export function useMessages() {
  const messages = useContext(Copy);
  if (!messages) throw new Error("Missing LanguageProvider");
  return messages;
}
