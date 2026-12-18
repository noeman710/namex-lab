"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ColorLayers } from "./transitions/color-layers";
import TransitionLink from "./transitions/transition-link";
import "./cookie-notice.css";

const noticeKey = "namexlab-storage-notice-v1";

export function CookieNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        if (localStorage.getItem(noticeKey)) return;
      } catch {
        // The notice can still be dismissed when storage is blocked.
      }
      setVisible(true);
    });
    function sync(event: StorageEvent) {
      if (event.key === noticeKey && event.newValue) setVisible(false);
    }
    window.addEventListener("storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(noticeKey, "dismissed");
    } catch {
      // Keep the in-memory dismissal for this visit.
    }
  }

  if (!visible || pathname === "/cookies") return null;

  return (
    <aside className="cookie-notice" aria-labelledby="cookie-title">
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="currentColor">
        <defs>
          <path
            id="cookie-edge"
            d="M56 9A42 42 0 1 0 91 48Q76 51 75 37Q60 39 62 25Q51 21 56 9Z"
            strokeLinejoin="round"
          />
        </defs>
        <use href="#cookie-edge" stroke="white" strokeWidth="11" />
        <use
          href="#cookie-edge"
          fill="var(--sweep-yellow)"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <circle cx="25" cy="32" r="5" />
        <circle cx="65" cy="78" r="5" />
        <circle cx="24" cy="68" r="4" />
        <circle cx="43" cy="19" r="3" />
        <circle cx="74" cy="15" r="5" />
        <circle cx="89" cy="28" r="3" />
        <ellipse cx="40" cy="44" rx="3.5" ry="8" />
        <ellipse cx="58" cy="44" rx="3.5" ry="8" />
        <path
          d="M32 57Q49 82 68 57M29 60l6-6m30 0 6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <h2 id="cookie-title">Cookies &amp; Storage</h2>
      <p>
        We use browser storage to remember the intro, sound settings and your
        place in Work. No analytics or advertising cookies.
      </p>
      <div>
        <TransitionLink href="/cookies">Learn more</TransitionLink>
        <button type="button" onClick={dismiss}>
          <ColorLayers />
          Got it
        </button>
      </div>
    </aside>
  );
}
