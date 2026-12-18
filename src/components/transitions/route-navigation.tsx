"use client";
import { useMessages } from "@/i18n/client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { play } from "../sound";
import { markProjectReturn } from "@/components/work/project-history";
import { layerSurface } from "./layer-surface";
import { ColorLayers } from "./color-layers";

type Navigate = (href: string, mode?: "push" | "replace" | "back") => boolean;
const Navigation = createContext<Navigate>(() => false);
export const useRouteNavigation = () => useContext(Navigation);

export function RouteNavigation({ children }: { children: ReactNode }) {
  const t = useMessages().transitionsRouteNavigation;

  const path = usePathname();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const surface = useRef<ReturnType<typeof layerSurface> | null>(null);
  const committed = useRef(path);
  const arriving = useRef(path);
  const timeout = useRef(0);

  const recover = useCallback((name?: string) => {
    window.clearTimeout(timeout.current);
    arriving.current = committed.current;
    surface.current?.reveal(name);
  }, []);

  useLayoutEffect(() => {
    if (!root.current) return;
    const instance = layerSurface(root.current);
    surface.current = instance;
    function historyChange() {
      if (location.pathname === committed.current) {
        if (arriving.current !== committed.current) recover();
        return;
      }
      if (
        committed.current.startsWith("/work/") &&
        location.pathname === "/work"
      )
        markProjectReturn();
      arriving.current = location.pathname;
      play("route");
      instance.hold();
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(recover, 6000);
    }
    window.addEventListener("popstate", historyChange);
    return () => {
      window.removeEventListener("popstate", historyChange);
      window.clearTimeout(timeout.current);
      instance.dispose();
      surface.current = null;
    };
  }, [recover]);

  useLayoutEffect(() => {
    if (path === committed.current) return;
    const from = committed.current;
    committed.current = path;
    if (from === "/work" && /^\/work\/[^/]+$/.test(path)) {
      history.replaceState(
        { ...history.state, namexProjectFromIndex: true },
        "",
      );
    }
    const frame = requestAnimationFrame(() => {
      const title = document.querySelector<HTMLElement>("main h1[data-title]");
      // Use the navigation label where the heading is a call to action.
      const routeNames: Record<string, string> = {
        "/": t.home,
        "/work": t.work,
        "/contact": t.contact,
        "/contact/project": t.projectInquiry,
        "/contact/success": t.inquiryConfirmation,
        "/careers/success": t.applicationConfirmation,
      };

      const name = routeNames[path] ?? title?.textContent?.trim();
      if (
        path !== "/work" ||
        !document.querySelector("[data-project-restored]")
      ) {
        if (title) {
          title.tabIndex = -1;
          title.focus({ preventScroll: true });
        }
      }
      const images = [
        ...document.querySelectorAll<HTMLImageElement>(
          'main img[loading="eager"]',
        ),
      ].filter((image) => image.getClientRects().length > 0 && !image.complete);
      if (!images.length) {
        recover(name);
        return;
      }
      void Promise.allSettled(images.map((image) => image.decode())).then(
        () => {
          if (committed.current === path && arriving.current === path)
            recover(name);
        },
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [path, recover, t]);

  const navigate = useCallback<Navigate>(
    (href, mode = "push") => {
      const next = new URL(href, location.href);
      if (
        next.origin !== location.origin ||
        next.pathname === committed.current ||
        !surface.current
      )
        return false;
      if (arriving.current === next.pathname) return true;
      if (committed.current.startsWith("/work/") && next.pathname === "/work")
        markProjectReturn();
      arriving.current = next.pathname;
      window.clearTimeout(timeout.current);
      play(
        next.pathname === "/contact/success" ||
          next.pathname === "/careers/success"
          ? "success"
          : "route",
      );
      surface.current.cover(() => {
        timeout.current = window.setTimeout(recover, 6000);
        const destination = next.pathname + next.search + next.hash;
        if (mode === "back") router.back();
        else if (mode === "replace") router.replace(destination);
        else router.push(destination);
      });
      return true;
    },
    [recover, router],
  );

  return (
    <Navigation.Provider value={navigate}>
      {children}
      <div
        ref={root}
        className="route-transition"
        data-phase="idle"
        aria-hidden="true"
      >
        <ColorLayers />
        <div className="route-title" />
      </div>
    </Navigation.Provider>
  );
}
