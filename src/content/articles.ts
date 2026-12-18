const date = "2026-12-14";
export const articles = [
  {
    slug: "the-first-useful-version",
    title: "The first useful version",
    category: "Product & SaaS",
    date,
    time: "4 min read",
    image: "relay",
    summary: "How to find the smallest workflow worth putting into production.",
    sections: [
      [
        "Start with a repeatable decision",
        "Ask users to walk through the last time they did the work. Find the decision they repeat every week and identify the inputs they needed to make it. A decision with a clear start and end gives you a boundary for the first product.",
      ],
      [
        "Define activation in observable terms",
        "A facilities manager signing in is a weak activation signal. Assigning a real work order and seeing the assignee accept it is much stronger. Decide which event indicates a user received value before you plan analytics.",
      ],
      [
        "Build the operational minimum",
        "List everything needed to run that one flow for real accounts. Include account recovery, permissions, failed payments and a support path. Where manual work remains, name its owner and decide when it becomes too expensive.",
      ],
      [
        "Set a date to revisit scope",
        "Review how quickly new accounts reach activation and where they get stuck. Use that evidence to choose whether to deepen the workflow or widen the product.",
      ],
    ],
    service: "saas-development",
  },
  {
    slug: "designing-for-exceptions",
    title: "Designing for exceptions",
    category: "Design & UX",
    date,
    time: "3 min read",
    image: "careers",
    summary:
      "What an operations screen should tell someone when a process breaks.",
    sections: [
      [
        "Lead with the next decision",
        "An error status describes a system condition. An exception view should also tell the operator what happened, which deadline it affects and what actions are available. Speak the language of the workflow.",
      ],
      [
        "Show the last reliable event",
        "When two systems disagree, surface their timestamps and sources. Avoid guessing which source wins. Give the operator enough context to resolve the discrepancy.",
      ],
      [
        "Keep a record of the resolution",
        "Capture why a manual override happened. During review, group these reasons to see which exceptions deserve better automation and which remain decisions for people.",
      ],
    ],
    service: "digital-solutions",
  },
  {
    slug: "the-case-for-an-audit-trail",
    title: "The case for an audit trail",
    category: "Engineering",
    date,
    time: "3 min read",
    image: "solutions",
    summary:
      "A practical model for tracing decisions across people and integrations.",
    sections: [
      [
        "Write down the questions first",
        "Can a manager tell who changed a deadline? Can support distinguish a retried webhook from a new action? Use these questions to decide which events merit a record.",
      ],
      [
        "Record intent and source",
        "A useful entry identifies the actor, action, entity and timestamp. Record the source system and operation identifier when integrations can retry. Keep sensitive payloads outside the event log.",
      ],
      [
        "Make it readable in context",
        "The people reviewing a decision should be able to see its history from the record itself. Keep a stable export format for investigations that need a longer time range.",
      ],
    ],
    service: "digital-solutions",
  },
  {
    slug: "verification-before-wallets",
    title: "Verification before wallets",
    category: "Blockchain & Web3",
    date,
    time: "3 min read",
    image: "ledger",
    summary:
      "Design the proof someone needs to see before asking them to connect.",
    sections: [
      [
        "Name the proof",
        "Start with the claim, the issuer and who needs to verify it. A useful verifier can recognize a revoked credential and explain the difference between an unknown issuer and an invalid proof.",
      ],
      [
        "Prototype the read-only path",
        "Allow a user to inspect what is being verified without a wallet. Test whether they can make a decision using an unfamiliar credential and explain why.",
      ],
      [
        "Add the write path last",
        "Map signatures and permissions to explicit actions. Set aside time to test recovery and prepare the system for independent review.",
      ],
    ],
    service: "blockchain",
  },
  {
    slug: "the-activation-baseline",
    title: "Set an activation baseline",
    category: "Business & Growth",
    date,
    time: "3 min read",
    image: "fieldwork",
    summary:
      "Make the early product funnel measurable before paying for distribution.",
    sections: [
      [
        "Pick a meaningful event",
        "Choose an action that corresponds to a job completed, such as sending a first report or resolving a real support ticket. Track when a new account reaches it.",
      ],
      [
        "Measure the starting point",
        "Run one weekly cohort before changing the flow. Record the source, the elapsed time and where someone dropped out. Mark dates when tracking or onboarding changed.",
      ],
      [
        "Work backward to an experiment",
        "Pick one friction point and decide what difference would change your next decision. A small experiment with a clear acceptance criterion is easier to learn from.",
      ],
    ],
    service: "growth-marketing",
  },
  {
    slug: "motion-with-an-exit",
    title: "Motion with an exit",
    category: "Lab Experiments",
    date,
    time: "3 min read",
    image: "lab",
    summary:
      "A small experiment in editorial transitions that leave the page usable.",
    sections: [
      [
        "Build the static composition",
        "Read the homepage at narrow and wide widths with motion disabled. Make sure the major sections remain legible and the links still communicate where they lead.",
      ],
      [
        "Keep motion close to an action",
        "A hover can move an arrow, a page change can reveal a new headline and a scroll can introduce a section. Leave paragraphs and controls available while those effects run.",
      ],
      [
        "Test interruption",
        "Use the keyboard, reverse direction and follow two links in quick succession. Any overlay needs a reliable exit and the reduced-motion version needs its own pass.",
      ],
    ],
    service: "web-experiences",
  },
] as const;
