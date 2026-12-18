"use client";
import { useMessages } from "@/i18n/client";

import { Tabs } from "radix-ui";

export function NameStudy() {
  const t = useMessages().theLabNameStudy;

  const parts = [
    ["Name", t.identity, t.whatsTheIdeaAndWhoIs],
    ["X", t.potential, t.whatCouldItBecomeWeTest],
    ["lab", t.experimentation, t.weDesignBuildAndTestA],
  ];

  return (
    <section id="name" className="shell lab-name">
      <h2 id="name-heading">{t.whatTheNameMeans}</h2>
      <Tabs.Root defaultValue="Name">
        <Tabs.List aria-labelledby="name-heading">
          {parts.map(([part]) => (
            <Tabs.Trigger key={part} value={part}>
              {part}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {parts.map(([part, meaning, copy]) => (
          <Tabs.Content key={part} value={part}>
            <h3>{meaning}</h3>
            <p>{copy}</p>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}
