import { CookieNotice } from "@/components/cookie-notice";
import { getPublication } from "@/data/publication";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/navigation";
import { RefreshLoader } from "@/components/refresh-loader";
import { RouteNavigation } from "@/components/transitions/route-navigation";
import { PhotoInks } from "@/components/editorial/photo-inks";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/content.css";
import "@/styles/forms.css";
import "@/styles/frame.css";
import "@/styles/site-menu.css";
import "@/styles/blur-reveal.css";
import "@/styles/project-index.css";
import "@/styles/editorial.css";
import "@/styles/editorial-responsive.css";
import "@/styles/portfolio.css";
import "@/styles/collections.css";
import "@/styles/directory.css";
import "@/styles/color-motion.css";

export const metadata: Metadata = {
  title: {
    default: "Namexlab | Digital Product Laboratory",
    template: "%s | Namexlab",
  },
  description:
    "An independent digital product laboratory for SaaS, custom digital solutions and Blockchain & Web3.",
  robots:
    process.env.NAMEXLAB_ALLOW_INDEXING === "true"
      ? undefined
      : { index: false, follow: false },
};

export default async function Layout({ children }: { children: ReactNode }) {
  const { featuredServices, projects } = await getPublication();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
                document.documentElement.dataset.localPreview = "";
              }
              const navigationType = performance.getEntriesByType("navigation")[0]?.type;
              const homeEntry = location.pathname === "/" && navigationType !== "back_forward";
              const startAtHero = homeEntry && (!location.hash || location.hash === "#intro");
              // Chromium may restore the old offset after pageshow, before the next frame.
              if (startAtHero) {
                window.addEventListener("pageshow", () => {
                  requestAnimationFrame(() => {
                    if (location.pathname === "/" && (!location.hash || location.hash === "#intro"))
                      window.scrollTo({ top: 0, behavior: "instant" });
                  });
                }, { once: true });
              }
              let firstVisit = homeEntry
                && matchMedia("(prefers-reduced-motion: no-preference)").matches;
              if (firstVisit) {
                try {
                  firstVisit = !sessionStorage.getItem("namexlab-intro");
                  sessionStorage.setItem("namexlab-intro", "1");
                } catch {}
              }
              if (startAtHero
                && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
                document.documentElement.dataset.heroIntro =
                  firstVisit || navigationType === "reload" ? "loader" : "direct";
              }
              if (firstVisit || navigationType === "reload") {
                document.documentElement.dataset.refreshLoading = "pending";
                setTimeout(() => {
                  if (document.documentElement.dataset.refreshLoading === "pending")
                    delete document.documentElement.dataset.refreshLoading;
                }, 10000);
              }
            `,
          }}
        />
      </head>
      <body id="top">
        <PhotoInks />
        <RefreshLoader />
        <div className="site-shell" id="site-shell">
          <RouteNavigation>
            <a href="#main" className="skip">
              Skip to content
            </a>
            <Header
              workImage={projects[0].image}
              services={featuredServices.map(({ slug, name }) => ({
                slug,
                name,
              }))}
            />
            <CookieNotice />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
          </RouteNavigation>
        </div>
      </body>
    </html>
  );
}
