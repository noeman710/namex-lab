export const jobs = [
  {
    slug: "product-engineer",
    title: "Ingénieur produit",
    department: "Ingénierie",
    location: "Maroc",
    mode: "À distance",
    contract: "Temps plein",
    summary:
      "Reliez les interfaces et les API aux besoins quotidiens des équipes.",
    duties: [
      "Développer et tester des fonctionnalités de bout en bout.",
      "Discuter des choix techniques avec les équipes design et produit.",
      "Fiabiliser les mises en production et améliorer la documentation technique.",
    ],
    qualifications: [
      "Maîtrise des technologies web avec typage statique.",
      "Expérience de la livraison et de la maintenance de logiciels en production.",
      "Capacité à expliquer clairement les décisions techniques par écrit.",
    ],
    question:
      "Décrivez une fonctionnalité que vous avez livrée et un compromis technique que vous avez dû faire.",
  },
  {
    slug: "product-designer",
    title: "Designer produit",
    department: "Design",
    location: "Maroc",
    mode: "Hybride",
    contract: "Contrat",
    summary:
      "Simplifiez les parcours complexes grâce à la recherche, aux prototypes et aux systèmes de design.",
    duties: [
      "Cartographier les processus métier et les parcours utilisateurs.",
      "Prototyper et tester les interactions complexes.",
      "Documenter les composants accessibles pour l’équipe technique.",
    ],
    qualifications: [
      "Un portfolio qui présente vos décisions et leurs résultats.",
      "Aisance à expliquer vos choix d’interaction et vos recherches auprès des utilisateurs.",
      "Expérience de la conception d’une interface, de l’idée à la mise en ligne.",
    ],
    question:
      "Décrivez un projet où la recherche a modifié vos choix de conception.",
  },
] as const;
