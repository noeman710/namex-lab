export const services = [
  {
    slug: "saas-development",
    name: "SaaS Development",
    summary:
      "Build a product people can subscribe to, depend on and grow with.",
    positioning:
      "Turn a difficult workflow into useful, dependable software that can grow account by account.",
    challenge:
      "A promising concept often arrives with more features than the first customer needs. We define the smallest paid workflow and build around it.",
    capabilities: [
      "Product discovery and prototyping",
      "Multi-tenant applications",
      "Billing and account administration",
      "Analytics and operational tooling",
    ],
    cases: [
      "A subscription workspace for facilities teams",
      "A reporting portal for a specialist consultancy",
    ],
    deliverables:
      "A working product, a documented deployment, an adoption dashboard and a backlog grounded in real usage.",
    budget:
      "The first estimate depends on account models, integrations and how much of the workflow needs to ship at launch.",
    technical:
      "Plan tenant isolation, permissions, billing events, migration and observability before onboarding the first account.",
    faq: "An MVP can validate a single workflow, provided it includes a real activation path and enough operational tooling to support early accounts.",
    project: "linkalya",
  },
  {
    slug: "digital-solutions",
    name: "Custom Digital Solutions",
    summary:
      "Replace workarounds with software built around how your business operates.",
    positioning:
      "Connect disconnected systems and make complex work easier to see, operate and improve.",
    challenge:
      "Critical decisions get buried in spreadsheets, handoffs and duplicate records. We map the work and follow it to the source.",
    capabilities: [
      "Operational platforms",
      "Workflow automation",
      "Data and API integrations",
      "Legacy product modernization",
    ],
    cases: [
      "A dispatch and exception console",
      "A customer portal integrated with existing operations",
    ],
    deliverables:
      "A workflow map, the application, migration runbooks, acceptance criteria and handover documentation.",
    budget:
      "Data migration, integration quality and the number of user roles usually drive scope.",
    technical:
      "Test migrations against sanitized data, document retries and make every critical action traceable.",
    faq: "We can start with one workflow and connect it to your current systems while the rest of the operation stays live.",
    project: "batiscan",
  },
  {
    slug: "blockchain",
    name: "Blockchain & Web3",
    summary:
      "Design and engineer products where verification or digital ownership matters.",
    positioning:
      "Give users a clear reason to interact with a wallet, a credential or a shared record.",
    challenge:
      "A distributed component adds complexity. We test whether portability, provenance or independent verification justifies it.",
    capabilities: [
      "Architecture and chain evaluation",
      "Wallet experiences",
      "Smart contract development",
      "Test planning and audit preparation",
    ],
    cases: [
      "Portable product attestations",
      "Wallet-enabled access to member resources",
    ],
    deliverables:
      "A threat model, integration documentation, test coverage and an independent audit scope where warranted.",
    budget:
      "Allow separately for independent review, deployment, monitoring and ongoing chain costs.",
    technical:
      "Scope trust assumptions, privileged actions, key management, test networks and incident ownership. Independent audit needs depend on the risk and launch scope.",
    faq: "We can prototype on a test network and review usability and trust boundaries before deciding how to launch.",
    project: "linkalya",
  },
  {
    slug: "strategy-design",
    name: "Strategy & Design",
    summary: "Find the right problem and give the product a clear direction.",
    positioning:
      "Make the next product decision with evidence your team can examine.",
    challenge:
      "Ideas compete for attention before the user problem and success criteria are agreed.",
    capabilities: [
      "Stakeholder interviews",
      "Journey mapping",
      "Interactive prototypes",
      "Design systems",
    ],
    cases: ["An onboarding redesign", "A prototype to test willingness to pay"],
    deliverables:
      "Research synthesis, prioritized opportunities, a testable prototype and a decision log.",
    budget:
      "Scope discovery around the number of user groups, decisions and prototype rounds.",
    technical:
      "Define accessible interaction patterns and validate with representative users before handoff.",
    faq: "Discovery and prototyping can be scoped on their own or as part of a build.",
    project: "collatera",
  },
  {
    slug: "web-experiences",
    name: "Web Experiences",
    summary:
      "Create a web presence that makes a complex offer easy to understand.",
    positioning:
      "Build editorial websites and product experiences with a clear path from browsing to action.",
    challenge:
      "An ambitious brand can become hard to navigate when the story, navigation and conversion paths are designed separately.",
    capabilities: [
      "Editorial websites",
      "Product launches",
      "Content architecture",
      "Accessible creative development",
    ],
    cases: [
      "A technical product launch",
      "A studio site with a structured project archive",
    ],
    deliverables:
      "A responsive website, a content model, editorial templates and a release checklist.",
    budget:
      "Page types, interaction complexity and editorial workflow shape the estimate.",
    technical:
      "Keep content readable without motion and prioritize usable loading behavior on slower connections.",
    faq: "Reusable templates can be connected to a CMS when editorial ownership and publishing needs are established.",
    project: "hotel-tarik",
  },
  {
    slug: "growth-marketing",
    name: "Growth & Marketing",
    summary:
      "Learn what brings the right people to your product and what helps them stay.",
    positioning:
      "Connect acquisition and activation so the team can understand where interest becomes adoption.",
    challenge:
      "Traffic can grow while teams still struggle to see who reaches the first meaningful product outcome.",
    capabilities: [
      "Measurement planning",
      "Campaign landing pages",
      "Lifecycle journeys",
      "Conversion experiments",
    ],
    cases: [
      "Activation for a self-serve subscription",
      "A campaign supporting a staged product launch",
    ],
    deliverables:
      "A measurement plan, experiment backlog, launch materials and a reporting structure.",
    budget:
      "Separate production, media spend and experiment scope for a useful estimate.",
    technical:
      "Decide what is measured, where consent is needed and how experiment data will be interpreted.",
    faq: "An initial engagement can focus on instrumentation and learning before any campaign spend.",
    project: "scanvivo",
  },
  {
    slug: "immersive-experiences",
    name: "Immersive Experiences",
    summary: "Make spaces, objects and ideas easier to explore digitally.",
    positioning:
      "Use spatial interaction to help people understand a place or product at their own pace.",
    challenge:
      "Still images lose scale and context when the customer needs to inspect a complex space or object.",
    capabilities: [
      "Virtual tours",
      "Spatial storytelling",
      "Interactive object views",
      "Lightweight web delivery",
    ],
    cases: [
      "A site walkthrough for a remote planning team",
      "A product demonstration built around inspection",
    ],
    deliverables:
      "A storyboard, optimized visual assets, an accessible interactive experience and a device test matrix.",
    budget:
      "Capture location, asset production, device targets and interaction depth are the main variables.",
    technical:
      "Plan a reduced-motion and low-bandwidth path from the start and verify touch and keyboard operation.",
    faq: "Existing models or photographs may be useful once their rights and technical quality are confirmed.",
    project: "scanvivo",
  },
] as const;
