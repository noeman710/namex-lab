export const articles = [
  {
    slug: "the-first-useful-version",
    title: "La première version utile",
    category: "Produit et SaaS",
    date: "2026-12-14",
    time: "4 min de lecture",
    image: "relay",
    summary: "Comment choisir le premier parcours à mettre en production.",
    sections: [
      [
        "Repérez une décision récurrente",
        "Demandez à vos utilisateurs de raconter leur dernière expérience. Quelle décision prennent-ils chaque semaine ? De quelles informations ont-ils besoin ? Une tâche dont le début et la fin sont clairs délimite votre première version.",
      ],
      [
        "Définissez un signe d’activation concret",
        "Une connexion renseigne peu sur l’utilité du produit. Si un responsable envoie une demande d’intervention et qu’un technicien l’accepte, vous en savez déjà plus. Choisissez ce signe avant de configurer vos outils de mesure.",
      ],
      [
        "Prévoyez les besoins du quotidien",
        "Listez ce qu’il faut pour accompagner de vrais clients. Pensez aux mots de passe oubliés, aux autorisations, aux échecs de paiement et aux demandes d’aide.",
      ],
      [
        "Fixez une date de bilan",
        "Mesurez le temps nécessaire pour atteindre cette première réussite. Regardez où les utilisateurs bloquent avant de choisir entre améliorer ce parcours et en ajouter un autre.",
      ],
    ],
    service: "saas-development",
  },
  {
    slug: "designing-for-exceptions",
    title: "Concevoir pour les imprévus",
    category: "Conception et UX",
    date: "2026-12-14",
    time: "3 min de lecture",
    image: "careers",
    summary:
      "Comment aider les équipes à agir quand une opération sort du cadre habituel.",
    sections: [
      [
        "Commencez par la prochaine décision",
        "Un code d’erreur décrit l’état du système. Pour agir, une personne doit aussi comprendre ce qui s’est passé, quelle échéance est menacée et quelles options lui restent. Utilisez le vocabulaire de son métier.",
      ],
      [
        "Montrez le dernier événement fiable",
        "Quand deux systèmes se contredisent, indiquez la source et l’heure de chaque information. Donnez à la personne qui intervient de quoi trancher.",
      ],
      [
        "Gardez une trace de la résolution",
        "Notez pourquoi une intervention manuelle a été nécessaire. Regroupez ces motifs pour distinguer les cas à automatiser de ceux qui exigent un jugement humain.",
      ],
    ],
    service: "digital-solutions",
  },
  {
    slug: "the-case-for-an-audit-trail",
    title: "Pourquoi garder une piste d’audit ?",
    category: "Ingénierie",
    date: "2026-12-14",
    time: "3 min de lecture",
    image: "solutions",
    summary:
      "Un historique utile permet de comprendre une décision et de remonter à sa source.",
    sections: [
      [
        "Notez les questions à résoudre",
        "Qui a changé cette échéance ? Le service client peut-il distinguer une nouvelle action d’une nouvelle tentative d’envoi ? Ces questions aident à choisir les événements à conserver.",
      ],
      [
        "Consignez l’intention et la source",
        "Indiquez qui a agi, quand, sur quel élément et pour quelle raison. Ajoutez un identifiant pour reconnaître les nouvelles tentatives d’une intégration. Gardez les données sensibles hors du journal.",
      ],
      [
        "Rendez l’historique accessible",
        "Affichez les changements sur la fiche concernée. Prévoyez un format d’export stable pour les analyses qui couvrent une longue période.",
      ],
    ],
    service: "digital-solutions",
  },
  {
    slug: "verification-before-wallets",
    title: "Vérifier avant de connecter un portefeuille",
    category: "Blockchain et Web3",
    date: "2026-12-14",
    time: "3 min de lecture",
    image: "ledger",
    summary:
      "Comment tester la valeur d’une preuve numérique avant de demander une signature.",
    sections: [
      [
        "Définissez la preuve",
        "Que veut-on prouver ? Qui délivre le justificatif et qui le vérifie ? L’outil doit reconnaître un justificatif révoqué et distinguer un émetteur inconnu d’une preuve invalide.",
      ],
      [
        "Testez la consultation seule",
        "Permettez la lecture sans portefeuille. Présentez un justificatif inédit à un utilisateur et demandez-lui quelle décision il prendrait et pourquoi.",
      ],
      [
        "Ajoutez la signature en dernier",
        "Associez chaque signature et chaque autorisation à une action précise. Prévoyez des tests de récupération et un examen indépendant.",
      ],
    ],
    service: "blockchain",
  },
  {
    slug: "the-activation-baseline",
    title: "Mesurer l’activation d’un produit",
    category: "Entreprises et croissance",
    date: "2026-12-14",
    time: "3 min de lecture",
    image: "fieldwork",
    summary:
      "Établissez un point de référence avant de modifier le parcours des nouveaux clients.",
    sections: [
      [
        "Choisissez un événement significatif",
        "Suivez une tâche terminée, comme l’envoi d’un premier rapport ou la résolution d’une demande réelle. Notez quand chaque nouveau compte y parvient.",
      ],
      [
        "Mesurez le point de départ",
        "Observez une semaine d’inscriptions avant tout changement. Notez la provenance des utilisateurs, les délais et les abandons. Consignez les dates des modifications apportées au suivi et au parcours.",
      ],
      [
        "Préparez un test ciblé",
        "Choisissez un obstacle et précisez quel résultat modifierait votre décision. Un test limité avec un critère de réussite clair sera plus facile à interpréter.",
      ],
    ],
    service: "growth-marketing",
  },
  {
    slug: "motion-with-an-exit",
    title: "Des animations qu’on peut interrompre",
    category: "Expériences du lab",
    date: "2026-12-14",
    time: "3 min de lecture",
    image: "lab",
    summary:
      "Comment préserver la lecture et la navigation quand une animation s’arrête en cours de route.",
    sections: [
      [
        "Commencez par la version fixe",
        "Lisez la page d’accueil sans animations sur petit et grand écran. Les sections doivent rester lisibles et la destination des liens doit être claire.",
      ],
      [
        "Reliez le mouvement à une action",
        "Une flèche peut bouger au survol, un titre apparaître au changement de page et une section se dévoiler au défilement. Laissez le texte et les commandes accessibles pendant ces effets.",
      ],
      [
        "Testez les interruptions",
        "Utilisez le clavier, changez de direction et suivez deux liens à la suite. Vérifiez que chaque panneau peut se fermer et testez séparément le mode de réduction des animations.",
      ],
    ],
    service: "web-experiences",
  },
] as const;
