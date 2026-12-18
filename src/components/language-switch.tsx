"use client";

import { useTransition } from "react";
import { useLocale, useMessages } from "@/i18n/client";
import { locales } from "@/i18n/shared";
import { setLanguage } from "@/i18n/language";
import { ColorLayers } from "./transitions/color-layers";

const names = { en: "English", fr: "Français" };

export function LanguageSwitch() {
  const current = useLocale();
  const [pending, startTransition] = useTransition();
  return (
    <div
      className="menu-language"
      role="group"
      aria-label={useMessages().language}
      aria-busy={pending}
    >
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-label={names[locale]}
          aria-pressed={current === locale}
          aria-disabled={pending}
          onClick={() => {
            if (!pending && current !== locale)
              startTransition(() => setLanguage(locale));
          }}
        >
          {current !== locale && <ColorLayers />}
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
