import { primaryServiceCount } from "@/content/service-slots";
import { TextAnchor } from "@/components/transitions/color-layers";
import { ArrowUp, ArrowUpRight, Send } from "lucide-react";
import { RotatingSymbol } from "./editorial/rotating-symbol-view";
import Link, { NavigationLink } from "./transitions/transition-link";
import { email, navigation, policies, socialLinks } from "@/content/studio";
import { getPublication } from "@/data/publication";

function Postcard() {
  return (
    <div className="footer-post">
      <div className="footer-letter">
        <div className="footer-stamp" aria-hidden="true">
          <span />
        </div>
        <h2>
          Let’s <span className="script-accent">Talk</span>
        </h2>
        <TextAnchor href={"mailto:" + email} className="footer-email">
          {email} <ArrowUpRight size="1em" aria-hidden />
        </TextAnchor>
        <div className="footer-send">
          <NavigationLink href="/contact/project" className="footer-project">
            Start a project <Send size={17} aria-hidden />
          </NavigationLink>
          <svg
            viewBox="0 0 220 74"
            className="footer-flight"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeDasharray="5 5"
              d="M3 39C64 107 141 46 114 19C87 -8 56 54 116 57Q167 60 208 9"
            />
            <path
              d="M187 10 210 6 208 28"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export async function Footer() {
  const { featuredServices } = await getPublication();
  return (
    <footer id="footer" className="footer shell">
      <div className="footer-grid">
        <Postcard />
        <div className="footer-directory">
          <nav aria-label="Studio">
            <h2>Studio</h2>
            {navigation.map(({ href, label }) => (
              <NavigationLink key={href} href={href}>
                <span>{label}</span>
              </NavigationLink>
            ))}
            <NavigationLink href="/contact">
              <span>Get in touch</span>
            </NavigationLink>
          </nav>
          <nav aria-label="Solutions">
            <h2>Solutions</h2>
            {featuredServices
              .slice(0, primaryServiceCount)
              .map(({ slug, name }) => (
                <NavigationLink key={slug} href={"/solutions/" + slug}>
                  <span>{name}</span>
                </NavigationLink>
              ))}
            <NavigationLink href="/solutions">
              <span>All solutions</span> <ArrowUpRight size="1em" aria-hidden />
            </NavigationLink>
          </nav>
          <nav aria-label="Social media" className="footer-social">
            {socialLinks.map(({ label, href }) => (
              <TextAnchor
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{label}</span> <ArrowUpRight size={17} aria-hidden />
              </TextAnchor>
            ))}
          </nav>
        </div>
      </div>
      <div className="footer-brand">
        <Link
          className="footer-logo"
          href="/#intro"
          aria-label="Namexlab home"
          draggable={false}
        >
          <RotatingSymbol wordmark />
        </Link>
      </div>
      <div className="footer-base">
        <span>© {new Date().getUTCFullYear()} Namexlab</span>
        <nav aria-label="Site information">
          {policies.map(({ href, label }) => (
            <NavigationLink key={href} href={href}>
              <span>{label}</span>
            </NavigationLink>
          ))}
          <NavigationLink href="/sitemap">
            <span>Site map</span>
          </NavigationLink>
        </nav>
        <NavigationLink
          className="back-top"
          href="#top"
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={17} aria-hidden />
        </NavigationLink>
      </div>
    </footer>
  );
}
