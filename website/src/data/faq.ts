export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-panel-1",
    question: "Qu'est-ce que Recal ?",
    answer:
      "Recal est une application desktop Windows open-source de veille automatisée. Elle surveille en continu les stages, hackathons, conférences et bourses, puis filtre automatiquement les offres pour ne vous afficher que celles qui correspondent à votre profil.",
  },
  {
    id: "faq-panel-2",
    question: "Quel problème résout Recal ?",
    answer:
      "Les meilleures opportunités sont éparpillées sur des dizaines de plateformes, newsletters et réseaux. Faire cette veille manuellement prend du temps, génère beaucoup de bruit et fait souvent rater des dates limites importantes.",
  },
  {
    id: "faq-panel-3",
    question: "À qui s'adresse Recal ?",
    answer:
      "Aux étudiants, jeunes diplômés, développeurs, chercheurs et porteurs de projets qui veulent repérer rapidement les stages, hackathons, conférences ou bourses pertinents sans passer leurs journées à rafraîchir des sites.",
  },
  {
    id: "faq-panel-4",
    question: "Comment l'utiliser au quotidien ?",
    answer:
      "Installez Recal sur Windows, définissez votre profil (mots-clés, domaines, localisation, type d'opportunité) et vos sources. L'application exécute ensuite une veille automatique toutes les 1 à 2 heures en arrière-plan et centralise les résultats pertinents.",
  },
  {
    id: "faq-panel-5",
    question: "Pourquoi est-ce utile et important ?",
    answer:
      "Sur les stages, bourses ou hackathons sélectifs, la réactivité fait la différence. Recal vous permet de postuler tôt tout en gardant une veille calme, structurée et sans surcharge mentale.",
  },
  {
    id: "faq-panel-6",
    question: "Quelles sont les fonctionnalités principales ?",
    answer:
      "Scan planifié toutes les 1 à 2 heures, filtrage intelligent basé sur votre profil, indexation locale rapide sur disque, suivi multi-catégories (stages, hackathons, conférences, bourses) et interface de lecture claire sans distraction.",
  },
  {
    id: "faq-panel-7",
    question: "Les développeurs peuvent-ils l'adapter à leur propre idée ?",
    answer:
      "Oui. Recal est open-source sur GitHub : vous pouvez forker le dépôt, ajouter vos propres sources ou scrapers, modifier la logique de filtrage et adapter l'outil à n'importe quelle veille (offres freelance, appels à projets, veille technologique, etc.).",
  },
  {
    id: "faq-panel-8",
    question: "Qu'en est-il de la sécurité et de mes données ?",
    answer:
      "Tout tourne en local sur votre machine : aucun compte cloud obligatoire, aucune télémétrie cachée. Vos critères de recherche, votre historique et vos résultats restent stockés sur votre disque, et le code est entièrement auditable sur GitHub.",
  },
  {
    id: "faq-panel-9",
    question: "Recal est-il gratuit et disponible sur d'autres systèmes ?",
    answer:
      "Recal est gratuit et open-source. L'application est disponible pour l'instant uniquement sur Windows, mais les développeurs peuvent consulter le code source sur GitHub pour contribuer ou adapter le projet à d'autres environnements.",
  },
];
