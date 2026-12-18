"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { ColorLayers } from "./color-layers";
import { useRouteNavigation } from "./route-navigation";

export default function TransitionLink({
  href,
  onNavigate,
  replace,
  ...props
}: ComponentProps<typeof Link>) {
  const navigate = useRouteNavigation();
  return (
    <Link
      {...props}
      href={href}
      replace={replace}
      onNavigate={(event) => {
        let cancelled = false;
        onNavigate?.({
          preventDefault() {
            cancelled = true;
            event.preventDefault();
          },
        });
        if (cancelled) return;
        // Repeated clicks must still scroll when the fragment already matches.
        if (
          href === "#top" ||
          (href === "/#intro" && location.pathname === "/")
        ) {
          event.preventDefault();
          if (location.hash !== (href === "#top" ? "#top" : "#intro"))
            history.replaceState(history.state, "", href);
          const title = document.querySelector<HTMLElement>(
            href === "#top" ? "main h1" : "#intro h1",
          );
          if (title) {
            title.tabIndex = -1;
            title.focus({ preventScroll: true });
          }
          window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
          return;
        }
        if (
          typeof href === "string" &&
          navigate(href, replace ? "replace" : "push")
        )
          event.preventDefault();
      }}
    />
  );
}

export function NavigationLink({
  children,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <TransitionLink {...props}>
      <ColorLayers />
      {children}
    </TransitionLink>
  );
}
