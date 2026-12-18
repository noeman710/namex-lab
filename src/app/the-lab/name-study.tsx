"use client";

import { Tabs } from "radix-ui";

const parts = [
  ["Name", "Identity", "What’s the idea, and who is it for?"],
  ["X", "Potential", "What could it become? We test the possibilities."],
  ["lab", "Experimentation", "We design, build and test a working version."],
];

export function NameStudy() {
  return (
    <section id="name" className="shell lab-name">
      <h2 id="name-heading">What The Name Means</h2>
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
