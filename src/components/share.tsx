"use client";
import { useMessages } from "@/i18n/client";
import { ColorLayers } from "@/components/transitions/color-layers";
import { useState } from "react";
import { Link2 } from "lucide-react";

export function Share() {
  const t = useMessages().share;

  const [message, setMessage] = useState("");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage(t.linkCopied);
    } catch {
      setMessage(t.copyTheAddressFromYourBrowser);
    }
  }
  return (
    <div className="share">
      <button className="action action-secondary" onClick={copyLink}>
        <ColorLayers /> {t.copyArticleLink}{" "}
        <Link2 size={16} aria-hidden="true" />
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
