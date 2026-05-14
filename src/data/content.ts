import {
  AlertCircle,
  BarChart3,
  Bell,
  Clock,
  Frown,
  Inbox,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const nav = {
  links: [
    { href: "#services", label: "Services" },
    { href: "#problemes", label: "Problèmes résolus" },
    { href: "#process", label: "Notre processus" },
    { href: "#secteurs", label: "Secteurs" },
  ],
  cta: "Réserver un appel",
};

export const hero = {
  eyebrow: "Automatisation pour les métiers spécialisés",
  title: "Votre entreprise tourne.",
  titleAccent: "Même sans vous.",
  description:
    "Automance conçoit des systèmes d'automatisation sur mesure pour les entreprises de métiers spécialisés et de services à domicile — afin que vous puissiez vous concentrer sur votre métier, pas sur l'administration.",
  stats: [
    { value: "10h+", label: "économisées / semaine" },
    { value: "100%", label: "sur mesure" },
    { value: "48h", label: "premier résultat" },
  ],
  ctaPrimary: "Réserver un appel gratuit",
  ctaSecondary: "Découvrir nos services",
};

export type Problem = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const problems: {
  outro: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  items: Problem[];
} = {
  outro:
    "Automance automatise tout ça — pendant que vous travaillez sur le terrain.",
  eyebrow: "Le problème",
  title: "Pourquoi votre croissance",
  titleAccent: "plafonne",
  description:
    "Vos compétences techniques sont solides. Mais les tâches administratives chronophages et manuelles freinent votre croissance.",
  items: [
    {
      icon: Clock,
      title: "Trop de temps perdu sur l'administratif",
      desc:
        "Devis, relances, confirmations de RDV, factures — des heures chaque semaine qui ne génèrent aucun revenu et épuisent vos équipes.",
    },
    {
      icon: Frown,
      title: "Des leads qui tombent dans l'oubli",
      desc:
        "Un prospect vous contacte le soir ou la fin de semaine. Sans réponse rapide, il appelle votre concurrent. Vous perdez des contrats sans même le savoir.",
    },
    {
      icon: Inbox,
      title: "Outils éparpillés, données perdues",
      desc:
        "CRM, agenda, WhatsApp, courriels, feuilles Excel — tout est cloisonné. Résultat : des erreurs, des doublons, et un suivi client catastrophique.",
    },
    {
      icon: Users,
      title: "Impossible de passer à l'échelle",
      desc:
        "Chaque nouveau client = plus de charge manuelle sur votre dos. Vous ne pouvez pas croître sans vous épuiser — ou embaucher du personnel coûteux.",
    },
    {
      icon: Bell,
      title: "Relances et suivis oubliés",
      desc:
        "Rappeler un client pour un devis non signé, envoyer un suivi post-service, demander un avis Google — tout ça disparaît dans les urgences du quotidien.",
    },
    {
      icon: BarChart3,
      title: "Aucune visibilité sur votre pipeline",
      desc:
        "Combien de devis en attente ? Quel technicien est disponible ? Quel client n'a pas payé ? Sans tableau de bord, vous gérez à l'aveugle.",
    },
  ],
};

export type ServiceTone = "teal" | "violet" | "blue" | "pink" | "cyan" | "amber";

export type Service = {
  id: string;
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  tone: ServiceTone;
};

export const services: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  items: Service[];
} = {
  eyebrow: "Nos services",
  title: "Tout ce que Automance",
  titleAccent: "automatise pour vous",
  description: "Des systèmes pensés pour les entreprises de terrain.",
  items: [
    {
      id: "suivi",
      label: "Suivi client",
      tone: "teal",
      title: "Relances & suivi automatiques",
      desc:
        "Ne perdez plus jamais un devis ou un client. Automance envoie les relances, les confirmations de RDV et les suivis post-service à votre place — au bon moment, avec le bon message.",
      bullets: [
        "Relance automatique des devis non signés",
        "Confirmation et rappel de rendez-vous",
        "Message de suivi post-intervention",
        "Demande d'avis Google automatisée",
      ],
    },
    {
      id: "leads",
      label: "Capture de leads",
      tone: "violet",
      title: "Qualification de leads 24/7",
      desc:
        "Un prospect vous contacte à 22h ? Notre système répond immédiatement, qualifie le besoin, collecte les informations essentielles et planifie un RDV dans votre agenda — sans que vous leviez le petit doigt.",
      bullets: [
        "Réponse instantanée aux nouveaux contacts",
        "Questionnaire de qualification automatique",
        "Intégration directe à votre agenda",
        "Notification immédiate pour les leads chauds",
      ],
    },
    {
      id: "crm",
      label: "CRM & pipeline",
      tone: "amber",
      title: "Pipeline de vente automatisé",
      desc:
        "Votre CRM se met à jour seul. Chaque lead avance automatiquement dans votre pipeline, les tâches sont créées, les équipes notifiées. Vous avez une vue en temps réel sur tout votre business.",
      bullets: [
        "Mise à jour CRM en temps réel",
        "Création automatique de tâches et d'alertes",
        "Tableau de bord unifié",
        "Rapports hebdomadaires automatiques",
      ],
    },
    {
      id: "admin",
      label: "Administration",
      tone: "pink",
      title: "Devis & facturation automatisés",
      desc:
        "Générer un devis ne prend plus 30 minutes. Les factures partent automatiquement après chaque intervention, les impayés sont relancés tout seuls.",
      bullets: [
        "Génération automatique devis & factures",
        "Relance automatique des impayés",
        "Synchronisation avec votre comptabilité",
        "Tableau de bord trésorerie",
      ],
    },
    {
      id: "plan",
      label: "Planification",
      tone: "cyan",
      title: "Planning & dispatching intelligent",
      desc:
        "Le bon technicien, au bon endroit, au bon moment — sans appeler personne. Le planning s'optimise par zone, par compétence et par disponibilité.",
      bullets: [
        "Dispatching intelligent par zone",
        "Optimisation des tournées",
        "Confirmations clients automatiques",
        "Vue temps réel des équipes",
      ],
    },
    {
      id: "rep",
      label: "Réputation",
      tone: "amber",
      title: "Avis Google & e-réputation",
      desc:
        "Chaque client satisfait reçoit une demande d'avis au bon moment. Les avis négatifs sont interceptés en privé. Votre note Google grimpe en pilote automatique.",
      bullets: [
        "Demande d'avis post-intervention",
        "Filtrage des retours négatifs en interne",
        "Réponses aux avis Google",
        "Suivi de votre note moyenne",
      ],
    },
  ],
};

export const process = {
  eyebrow: "Notre approche",
  title: "De l'idée à l'automatisation",
  titleAccent: "en 4 étapes",
  description:
    "Un processus simple, transparent et orienté résultats — du premier appel jusqu'au système en production.",
  steps: [
    {
      step: "01",
      title: "Appel de découverte",
      desc:
        "On analyse ensemble vos opérations actuelles, vos outils, et vos plus grandes pertes de temps. En 30 minutes, on identifie exactement ce qui peut être automatisé — et ce que ça vous rapporte.",
    },
    {
      step: "02",
      title: "Conception du système",
      desc:
        "On conçoit votre système d'automatisation sur mesure : chaque flux, chaque intégration, chaque déclencheur. Vous validez tout avant qu'on développe quoi que ce soit.",
    },
    {
      step: "03",
      title: "Déploiement & test",
      desc:
        "On intègre le système à vos outils existants, on teste chaque scénario, et on s'assure que tout fonctionne parfaitement avant de passer en production.",
    },
    {
      step: "04",
      title: "Suivi & optimisation",
      desc:
        "On reste présents. Chaque mois, on analyse les performances, on affine les flux, et on ajoute de nouvelles automatisations selon l'évolution de votre business.",
    },
  ],
  cta: "Démarrer maintenant",
};

export const industries = {
  eyebrow: "Secteurs desservis",
  title: "Conçu pour les entreprises qui travaillent",
  titleAccent: "sur le terrain",
  description:
    "Automance comprend les réalités opérationnelles de chaque métier. Nos automatisations sont adaptées au contexte — pas génériques.",
  items: [
    { emoji: "🔧", name: "Plomberie", desc: "Gestion des urgences, dispatching, relances et facturation." },
    { emoji: "⚡", name: "Électricité", desc: "Devis automatiques, suivi de chantier, rappels de permis." },
    { emoji: "❄️", name: "CVAC & climatisation", desc: "Contrats d'entretien, rappels saisonniers, planification." },
    { emoji: "🏠", name: "Rénovation & construction", desc: "Gestion de projets, sous-traitants, jalons clients." },
    { emoji: "🌿", name: "Aménagement paysager", desc: "Tournées planifiées, rappels saisonniers, contrats." },
    { emoji: "🧹", name: "Nettoyage commercial", desc: "Calendriers récurrents, gestion équipes, qualité." },
    { emoji: "🔑", name: "Serrurerie & sécurité", desc: "Urgences 24/7, suivi interventions, facturation." },
    { emoji: "🚚", name: "Déménagements", desc: "Réservations, coordination équipes, suivi temps réel." },
    { emoji: "🐛", name: "Extermination", desc: "Traitements récurrents, rapports, suivi réglementaire." },
  ],
  outro: "Votre secteur n'est pas listé ? Contactez-nous — on s'adapte.",
};

export const contact = {
  eyebrow: "Contact",
  title: "Prêt à reprendre le contrôle de",
  titleAccent: "votre temps ?",
  description:
    "Réservez un appel de 30 minutes. On analyse votre situation et on vous montre concrètement les automatisations possibles — sans engagement.",
  benefits: [
    "100% gratuit & sans engagement",
    "Analyse personnalisée de votre business",
    "Résultats concrets dès la première semaine",
  ],
};

export const footer = {
  tagline:
    "Automatisation sur mesure pour les entreprises de métiers spécialisés et de services à domicile.",
  links: [
    { href: "#services", label: "Services" },
    { href: "#problemes", label: "Problèmes résolus" },
    { href: "#process", label: "Notre processus" },
    { href: "#secteurs", label: "Secteurs" },
    { href: "#contact", label: "Contact" },
  ],
  cta: "Réserver un appel",
};
