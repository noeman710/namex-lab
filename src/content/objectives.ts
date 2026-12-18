const startingPoint = "Help me find a starting point";

export const objectives = [
  {
    label: "Launch a new product",
    href: "/solutions/saas-development",
    preview:
      "Pick the first task your customers need to finish. Prototype it, test it with them and build the first release around it.",
    previewFr:
      "Identifiez la première tâche de vos clients. Testez un prototype avec eux et construisez votre première version autour de cette tâche.",
    art: "launch",
  },
  {
    label: "Modernize my business",
    href: "/solutions/digital-solutions",
    preview:
      "Bring scattered spreadsheets, approvals and handoffs into one workspace built around your team’s day.",
    previewFr:
      "Réunissez vos feuilles de calcul, vos validations et vos échanges dans un espace adapté à votre équipe.",
    art: "layers",
  },
  {
    label: "Improve existing software",
    href: "/solutions/strategy-design",
    preview:
      "Find where people get stuck in your product and try a simpler path before committing to a rebuild.",
    previewFr:
      "Repérez les obstacles que rencontrent vos utilisateurs et testez un parcours plus simple avant une refonte.",
    art: "focus",
  },
  {
    label: "Build a Web3 product",
    href: "/solutions/blockchain",
    preview:
      "Map what people need to verify, then design the wallet, contract and payment flow around that moment.",
    previewFr:
      "Identifiez ce que vos utilisateurs doivent vérifier, puis concevez le portefeuille, le contrat et le parcours de paiement.",
    art: "orbit",
  },
  {
    label: startingPoint,
    href: "/contact?" + new URLSearchParams({ objective: startingPoint }),
    preview:
      "Tell us who you’re helping and what slows them down. We’ll help you choose a small first experiment.",
    previewFr:
      "Dites-nous qui vous souhaitez aider et ce qui vous freine. Nous choisirons ensemble une première piste à tester.",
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
