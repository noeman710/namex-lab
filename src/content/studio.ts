import type { Messages } from "@/i18n/shared";
export const navigation = (labels: Messages["links"]) => [
  { href: "/work", label: labels.work },
  { href: "/the-lab", label: labels.theLab },
  { href: "/insights", label: labels.insights },
  { href: "/careers", label: labels.careers },
];

export const email = "contact@namexlab.com";

export const linkedIn =
  "https://www.linkedin.com/search/results/companies/?keywords=Namexlab";

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/explore/search/keyword/?q=Namexlab",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/search/pages/?q=Namexlab",
  },
  { label: "TikTok", href: "https://www.tiktok.com/search/user?q=Namexlab" },
  { label: "X", href: "https://x.com/search?q=Namexlab&f=user" },
  { label: "LinkedIn", href: linkedIn },
];

export const method = [
  [
    "Discover",
    "Interviews and a map of your current workflow expose the decisions and handoffs worth changing.",
  ],
  [
    "Define",
    "Receive a prioritized scope, acceptance criteria, early risks and a plan for testing the first release.",
  ],
  [
    "Design",
    "Review an interactive prototype with representative users and a design system ready for implementation.",
  ],
  [
    "Engineer",
    "Use a working staging environment, test critical paths and review the product in regular increments.",
  ],
  [
    "Launch",
    "Receive a release plan, operational documentation and a handover that covers ownership and access.",
  ],
  [
    "Evolve",
    "Use usage evidence, feedback and reliability signals to shape the next backlog.",
  ],
] as const;

export const questions = [
  [
    "How much will my project cost?",
    "We can discuss a budget range once we understand the workflow, integrations and first release. A focused discovery engagement can make a larger estimate more concrete.",
  ],
  [
    "How long does a build take?",
    "Timing depends on what needs to ship, how quickly decisions can be made and what needs to integrate. We define milestones and risks together during scoping.",
  ],
  [
    "Do I need technical requirements?",
    "Bring the business problem, who experiences it and how you handle it today. Those are enough to start a project conversation.",
  ],
  [
    "Who owns the deliverables?",
    "Discuss source code, assets, third-party licenses and account access before work begins so ownership can be recorded in the project agreement.",
  ],
  [
    "Can you improve an existing product?",
    "Yes. We can review a specific workflow, map dependencies and prioritize improvements around the systems your users already rely on.",
  ],
  [
    "How is security handled?",
    "We discuss permissions, data sensitivity and the consequences of failure during discovery. The resulting scope can include security testing, monitoring and independent review.",
  ],
  [
    "What happens after launch?",
    "Handover, monitoring and ongoing development can be scoped during planning. Agree on who owns each responsibility before release.",
  ],
] as const;

export const hiring = [
  [
    "Introductory conversation",
    "Discuss the work you want to do and the conditions that help you do it well.",
  ],
  [
    "Portfolio review",
    "Walk through a project, explain a hard decision and show what you learned.",
  ],
  [
    "Working discussion",
    "Talk through a realistic brief and the questions you would ask before committing to an approach.",
  ],
  [
    "Decision",
    "Review the role, collaboration model and terms before deciding whether to proceed.",
  ],
] as const;

export const policies = (labels: Messages["links"]) => [
  { href: "/privacy", label: labels.privacyPolicy },
  { href: "/terms", label: labels.termsOfService },
  { href: "/cookies", label: labels.cookies },
];
