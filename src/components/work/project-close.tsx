"use client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useRouteNavigation } from "@/components/transitions/route-navigation";
import { markProjectReturn, readWorkPosition } from "./project-history";

export function ProjectClose() {
  const router = useRouter();
  const navigate = useRouteNavigation();
  const close = useCallback(() => {
    const back = history.state?.namexProjectFromIndex === true;
    if (back && readWorkPosition().selected) markProjectReturn();
    if (!navigate("/work", back ? "back" : "replace")) {
      if (back) router.back();
      else router.replace("/work");
    }
  }, [navigate, router]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        document.querySelector('[role="dialog"], [role="listbox"]')
      )
        return;
      event.preventDefault();
      close();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [close]);
  return (
    <button
      type="button"
      className="project-close"
      aria-label="ESC Close project"
      onClick={close}
    >
      <ColorLayers />
      Esc <X size={19} aria-hidden="true" />
    </button>
  );
}
