const startingPoint = "Help me find a starting point";

export const objectives = [
  {
    label: "Launch a new product",
    href: "/solutions/saas-development",
    preview:
      "Pick the first task your customers need to finish. Prototype it, test it with them and build the first release around it.",
    art: "launch",
  },
  {
    label: "Modernize my business",
    href: "/solutions/digital-solutions",
    preview:
      "Bring scattered spreadsheets, approvals and handoffs into one workspace built around your team’s day.",
    art: "layers",
  },
  {
    label: "Improve existing software",
    href: "/solutions/strategy-design",
    preview:
      "Find where people get stuck in your product and try a simpler path before committing to a rebuild.",
    art: "focus",
  },
  {
    label: "Build a Web3 product",
    href: "/solutions/blockchain",
    preview:
      "Map what people need to verify, then design the wallet, contract and payment flow around that moment.",
    art: "orbit",
  },
  {
    label: startingPoint,
    href: "/contact?" + new URLSearchParams({ objective: startingPoint }),
    preview:
      "Tell us who you’re helping and what slows them down. We’ll help you choose a small first experiment.",
    art: "spark",
  },
] as const;

export function initialObjectiveFor(value?: string | string[]) {
  return objectives.find((item) => item.label === value)?.label;
}
export const inquiryObjectives = [
  ...objectives.map((item) => item.label),
  "Something else",
];
export const inquiryStages = [
  "Early idea",
  "Research or prototype",
  "Existing product",
  "Planning a launch",
  "Still figuring it out",
];
