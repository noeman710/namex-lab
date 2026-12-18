"use client";
import { ColorLayers } from "@/components/transitions/color-layers";
import { useState } from "react";
import { Link2 } from "lucide-react";

export function Share() {
  const [message, setMessage] = useState("");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied.");
    } catch {
      setMessage("Copy the address from your browser to share this article.");
    }
  }
  return (
    <div className="share">
      <button className="action action-secondary" onClick={copyLink}>
        <ColorLayers /> Copy article link <Link2 size={16} aria-hidden="true" />
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
