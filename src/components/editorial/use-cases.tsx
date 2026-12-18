"use client";
import { useLocale, useMessages } from "@/i18n/client";

import { ColorLayers } from "../transitions/color-layers";
import { Accordion } from "radix-ui";
import { ArrowRight, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import "./use-cases.css";

import { cases as frenchCases } from "@/content/fr/use-cases";
import { cases as englishCases } from "@/content/use-cases";

export function UseCases() {
  const locale = useLocale();
  const cases = locale === "fr" ? frenchCases : englishCases;
  const t = useMessages().useCases;

  return (
    <section id="use-cases" className="section shell use-cases">
      <h2 className="section-title">
        {t.whereThis} <span className="script-accent">{t.workFits}</span>
      </h2>
      <Accordion.Root
        key={locale}
        type="single"
        collapsible
        defaultValue={cases[0].title}
      >
        {cases.map(({ title, summary, steps, color }, index) => (
          <Accordion.Item
            key={title}
            value={title}
            className="case-row sweep-card"
            style={{ "--case-color": color } as CSSProperties}
          >
            <ColorLayers />
            <Accordion.Header>
              <Accordion.Trigger className="case-trigger">
                <span className="case-number">(0{index + 1})</span>
                <span className="case-name">{title}</span>
                <span className="case-summary">{summary}</span>
                <Plus aria-hidden="true" strokeWidth={1.4} />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="case-flow">
              <ol aria-label={t.exampleWorkflow}>
                {steps.map((step, i) => (
                  <li key={step}>
                    {i > 0 && (
                      <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                    )}
                    {step}
                  </li>
                ))}
              </ol>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
