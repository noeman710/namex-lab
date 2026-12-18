"use client";
import { useMessages } from "@/i18n/client";

import { Tabs } from "radix-ui";
import { useState } from "react";
import {
  ArrowRight,
  Search,
  Sparkles,
  Handshake,
  House,
  ScanLine,
  Box,
  MapPin,
  PanelsTopLeft,
  MessagesSquare,
  Globe2,
  FileCheck2,
  Workflow,
  BedDouble,
  CalendarDays,
  Images,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { ColorLayers } from "@/components/transitions/color-layers";

import type { Project } from "@/data/contracts";

const icons = {
  Search,
  Sparkles,
  Handshake,
  House,
  ScanLine,
  Box,
  MapPin,
  PanelsTopLeft,
  MessagesSquare,
  Globe2,
  FileCheck2,
  Workflow,
  BedDouble,
  CalendarDays,
  Images,
  Layers,
} satisfies Record<Project["features"][number]["icon"], LucideIcon>;

const number = (n: number) => String(n + 1).padStart(2, "0");

export function FeatureDeck({
  title,
  features,
}: {
  title: string;
  features: Project["features"];
}) {
  const t = useMessages().workDetailFeatureDeck;

  const [index, setIndex] = useState(0);
  return (
    <section id="product" className="shell story-features">
      <h2 className="section-title">
        {t.insideThe} <span className="script-accent">{t.product}</span>
      </h2>
      <Tabs.Root
        className="story-deck"
        orientation="vertical"
        value={String(index)}
        onValueChange={(v) => setIndex(Number(v))}
      >
        <Tabs.List aria-label={t.productFeatures}>
          {features.map((feature, i) => (
            <Tabs.Trigger className="story-tab" key={i} value={String(i)}>
              <ColorLayers />
              <span aria-hidden>({number(i)})</span>
              <span>{feature.title}</span>
              <ArrowRight aria-hidden />
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {features.map((feature, i) => {
          const Icon = icons[feature.icon];
          return (
            <Tabs.Content
              key={i}
              value={String(i)}
              className="story-panel"
              data-tone={i % 3}
            >
              <div className="story-ticket">
                <div className="story-ticket-top">
                  <strong>{title}</strong>
                  <span>
                    {number(i)} / {number(features.length - 1)}
                  </span>
                </div>
                <div className="story-stamp" aria-hidden>
                  <Icon strokeWidth={1.6} />
                </div>
                <p>{feature.description}</p>
                <div className="story-ticket-end" aria-hidden>
                  <span />
                  {title}
                </div>
              </div>
            </Tabs.Content>
          );
        })}
      </Tabs.Root>
    </section>
  );
}
