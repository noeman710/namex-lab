import { portfolioImage } from "@/lib/portfolio-image";
import { CtaTunnel } from "./editorial/cta-tunnel";
import { ColorLayers } from "@/components/transitions/color-layers";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "@/components/transitions/transition-link";
import type { ReactNode } from "react";
import { BrandWordmark } from "./brand-wordmark";

export function Action({
  href,
  children,
  kind = "primary",
}: {
  href: string;
  children: ReactNode;
  kind?: "primary" | "secondary" | "text";
}) {
  const Tag =
    href.startsWith("mailto:") || href.startsWith("https:") ? "a" : Link;
  const Icon = kind === "text" ? ArrowRight : ArrowUpRight;
  return (
    <Tag href={href} className={"action action-" + kind}>
      <ColorLayers />
      <span>{children}</span>
      <Icon size={19} aria-hidden="true" />
    </Tag>
  );
}

export function Brand() {
  return (
    <span className="brand-wordmark">
      <BrandWordmark />
    </span>
  );
}

export function Cover({
  name,
  eager = false,
}: {
  name: string;
  eager?: boolean;
}) {
  return (
    <div className="editorial-cover" aria-hidden="true">
      <Image
        src={portfolioImage(name)}
        fill
        alt=""
        unoptimized
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}

const accents: Record<string, string> = {
  "The Lab": "Lab",
  "Let’s talk": "talk",
  "What are we building?": "building?",
  "Featured insights": "insights",
  "Latest insights": "insights",
  "Selected work": "work",
  "How we build": "build",
  "Life at Namexlab": "Namexlab",
  "Build with us": "us",
  "Start a project": "project",
};

function DisplayTitle({ title }: { title: string }) {
  const accent = accents[title];
  if (!accent) return title;
  return (
    <>
      {title.slice(0, -accent.length)}
      <span className="script-accent">{accent}</span>
    </>
  );
}

export function Section({
  title,
  children,
  id,
  className = "",
}: {
  title: string;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={"section shell " + className}>
      <h2 className="section-title" tabIndex={-1}>
        <DisplayTitle title={title} />
      </h2>
      {children}
    </section>
  );
}

export function FeatureSection({
  id,
  title,
  cover,
  children,
}: {
  id: string;
  title: string;
  cover: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section shell feature-section">
      <Cover name={cover} />
      <div>
        <h2 className="section-title" tabIndex={-1}>
          <DisplayTitle title={title} />
        </h2>
        <div className="prose">{children}</div>
      </div>
    </section>
  );
}

export function CTA({
  title = "What are we building?",
  text = "Tell us what you want to create or what needs to work better.",
  href = "/contact",
  label = "Start a project",
}) {
  return (
    <section id="start" className="cta">
      <CtaTunnel />
      <div className="shell cta-inner">
        <h2 tabIndex={-1}>
          <DisplayTitle title={title} />
        </h2>
        <div>
          <p>{text}</p>
          <Action href={href}>{label}</Action>
        </div>
      </div>
    </section>
  );
}
