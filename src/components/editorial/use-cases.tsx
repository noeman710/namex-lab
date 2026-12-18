"use client";

import { ColorLayers } from "../transitions/color-layers";
import { Accordion } from "radix-ui";
import { ArrowRight, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import "./use-cases.css";

import { cases } from "@/content/use-cases";

export function UseCases() {
  return (
    <section id="use-cases" className="section shell use-cases">
      <h2 className="section-title">
        Where this <span className="script-accent">work fits</span>
      </h2>
      <Accordion.Root type="single" collapsible defaultValue={cases[0].title}>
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
              <ol aria-label="Example workflow">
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
