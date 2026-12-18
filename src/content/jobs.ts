export const jobs = [
  {
    slug: "product-engineer",
    title: "Product Engineer",
    department: "Engineering",
    location: "Morocco",
    mode: "Remote",
    contract: "Full time",
    summary: "Work across interfaces, APIs and real operational workflows.",
    duties: [
      "Build and test end-to-end product features.",
      "Discuss tradeoffs with design and product collaborators.",
      "Improve release reliability and operational documentation.",
    ],
    qualifications: [
      "Comfort working across a typed web stack.",
      "Examples of shipping and maintaining usable software.",
      "Clear written communication around technical decisions.",
    ],
    question:
      "Tell us about a feature you shipped and the technical tradeoff you made.",
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    department: "Design",
    location: "Morocco",
    mode: "Hybrid",
    contract: "Contract",
    summary:
      "Make complex workflows clearer through research, prototypes and design systems.",
    duties: [
      "Map business and user workflows.",
      "Prototype and test demanding product interactions.",
      "Document accessible design patterns for engineering.",
    ],
    qualifications: [
      "A portfolio with clear decisions and outcomes.",
      "Comfort discussing interaction details and user research.",
      "Experience bringing an idea from concept into a shipped interface.",
    ],
    question: "Describe a project where research changed what you designed.",
  },
] as const;
