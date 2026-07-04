import type { Conversation, Meeting, Room, SearchResult, Source, Suggestion } from "../types";

export const SUGGESTIONS: Suggestion[] = [
  {
    tag: "Recherche législative",
    text: "Quel est le rôle du rapporteur d'un texte de loi ?",
  },
  {
    tag: "Procédure",
    text: "Comment fonctionne la navette parlementaire et la commission mixte paritaire ?",
  },
  {
    tag: "Institutions",
    text: "Que permet l'article 49 alinéa 3 de la Constitution ?",
  },
  {
    tag: "Données ouvertes",
    text: "Quelles données de l'Assemblée nationale sont disponibles en open data ?",
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  { id: 1, title: "Amendements PLF 2026", date: "auj." },
  { id: 2, title: "Récap — Commission des lois", date: "mar." },
  { id: 3, title: "RGPD et collectivités locales", date: "28/06" },
  { id: 4, title: "QAG santé — synthèse mensuelle", date: "25/06" },
  { id: 5, title: "Audition Cour des comptes", date: "19/06" },
];

export const SEARCH_DATA: SearchResult[] = [
  {
    type: "Rapport",
    ref: "N° 1680",
    date: "30 juin 2026",
    title: "Rapport sur le projet de loi de finances pour 2026 — première partie",
    excerpt:
      "…la commission a adopté l'amendement I-CF482 relevant le plafond de la décote de l'impôt sur le revenu pour les foyers modestes…",
    cat: "Rapports",
  },
  {
    type: "Amendement",
    ref: "I-CF482",
    date: "26 juin 2026",
    title: "Amendement au PLF 2026 — article 2 (décote de l'impôt sur le revenu)",
    excerpt:
      "Le présent amendement relève de 4 % le plafond de la décote afin de neutraliser les effets de l'inflation sur les foyers modestes.",
    cat: "Amendements",
  },
  {
    type: "Texte de loi",
    ref: "N° 1542",
    date: "12 juin 2026",
    title: "Projet de loi relatif à la régulation des services numériques",
    excerpt:
      "L'article 3 encadre les obligations de transparence des très grandes plateformes, en articulation avec le règlement européen DSA.",
    cat: "Textes de loi",
  },
  {
    type: "Compte rendu",
    ref: "CR 2025-2026 n° 74",
    date: "24 juin 2026",
    title: "Commission des lois — examen du projet de loi numérique",
    excerpt:
      "La commission a examiné 118 amendements et adopté les articles 1er à 5 modifiés ; l'article 3 a fait l'objet d'un débat sur la conformité au droit européen.",
    cat: "Comptes rendus",
  },
  {
    type: "Données ouvertes",
    ref: "data.assemblee-nationale.fr",
    date: "mise à jour quotidienne",
    title: "Questions au Gouvernement — jeu de données XVIIᵉ législature",
    excerpt:
      "Ensemble des questions au Gouvernement, avec thème, auteur, groupe et ministère interrogé. 14 questions relatives à la santé en juin 2026.",
    cat: "Données ouvertes",
  },
];

export const SEARCH_FILTERS = [
  "Tous",
  "Textes de loi",
  "Rapports",
  "Amendements",
  "Comptes rendus",
  "Données ouvertes",
];

export const MEETINGS: Meeting[] = [
  {
    id: 1,
    badge: "Commission",
    badgeColor: "var(--pill-text)",
    date: "Auj. 09 h 30",
    title: "Commission des finances — PLF 2026, première partie",
    meta: "2 h 10 · 38 présents · 3 décisions",
    duree: "2 h 10",
    participants: "38 présents · Présidence : M. le Président de la commission des finances",
    synthese:
      "La commission a poursuivi l'examen de la première partie du PLF 2026. Les débats ont porté principalement sur l'article 2 (barème de l'impôt sur le revenu) et sur les crédits d'impôt en faveur de la transition énergétique. Trois amendements ont été adoptés, quarante et un rejetés.",
    decisions: [
      "Adoption de l'amendement I-CF482 relevant le plafond de la décote (32 voix pour, 6 contre).",
      "Prorogation d'un an du crédit d'impôt rénovation énergétique des bâtiments communaux (I-CF317).",
      "Demande de rapport au Gouvernement sur le rendement de la taxe sur les services numériques (I-CF529).",
    ],
    actions: [
      { text: "Transmettre le texte adopté au service de la séance avant vendredi 12 h", qui: "Secrétariat" },
      { text: "Préparer la contre-argumentation sur les sous-amendements attendus en séance", qui: "Rapporteur général" },
      { text: "Vérifier le chiffrage de l'amendement I-CF482 avec Bercy", qui: "Administrateurs" },
    ],
    transcript: [
      {
        time: "09:47",
        qui: "Le Rapporteur général",
        text: "Je propose donc de maintenir le plafond adopté en première lecture, tout en l'indexant sur l'inflation constatée.",
      },
      {
        time: "09:52",
        qui: "Mme Moreau",
        text: "Le chiffrage de cette mesure intègre-t-il la revalorisation du barème annoncée en septembre ?",
      },
      {
        time: "09:53",
        qui: "Le Rapporteur général",
        text: "Oui, le chiffrage transmis par la direction de la législation fiscale en tient compte.",
      },
    ],
  },
  {
    id: 2,
    badge: "Groupe de travail",
    badgeColor: "#C5A55A",
    date: "Mar. 14 h 00",
    title: "Groupe de travail — données ouvertes de l'Assemblée",
    meta: "1 h 05 · 9 présents · 2 décisions",
    duree: "1 h 05",
    participants: "9 présents · Présidence : Mme la Vice-présidente",
    synthese:
      "Le groupe de travail a validé le calendrier de publication des jeux de données de la session et arbitré le format de diffusion des comptes rendus de commissions.",
    decisions: [
      "Publication des comptes rendus au format XML ouvert à compter de septembre.",
      "Ajout d'un jeu de données « scrutins publics » enrichi des explications de vote.",
    ],
    actions: [
      { text: "Rédiger la note de cadrage pour le Bureau", qui: "Secrétariat général" },
      { text: "Auditionner les réutilisateurs (presse, civic tech) début septembre", qui: "Groupe de travail" },
    ],
    transcript: [
      {
        time: "14:12",
        qui: "Mme la Vice-présidente",
        text: "L'objectif est que chaque scrutin public soit exploitable en données ouvertes sous 24 heures.",
      },
      {
        time: "14:20",
        qui: "M. Ferrand",
        text: "Le format XML retenu est-il compatible avec celui du Sénat ?",
      },
    ],
  },
  {
    id: 3,
    badge: "Audition",
    badgeColor: "var(--pill-text)",
    date: "19 juin",
    title: "Audition du Premier président de la Cour des comptes",
    meta: "1 h 45 · 52 présents · 1 décision",
    duree: "1 h 45",
    participants: "52 présents · Commission des finances",
    synthese:
      "Le Premier président a présenté le rapport sur la situation et les perspectives des finances publiques, en insistant sur la trajectoire de dette et l'exécution 2025.",
    decisions: [
      "Inscription d'un débat sur la trajectoire des finances publiques à l'ordre du jour de la semaine de contrôle.",
    ],
    actions: [{ text: "Adresser les questions écrites complémentaires à la Cour", qui: "Membres" }],
    transcript: [
      {
        time: "10:05",
        qui: "Le Premier président",
        text: "L'exécution 2025 fait apparaître un déficit légèrement inférieur à la prévision, mais la trajectoire reste fragile.",
      },
    ],
  },
];

export const ROOMS: Room[] = [
  { name: "Salle Lamartine", status: "Session active", s: "live", detail: "Commission des finances · transcription en cours" },
  { name: "Salle Colbert", status: "Disponible", s: "ok", detail: "Dites « LASSAY » pour démarrer une session" },
  { name: "Salle 6350 — Ferry", status: "Disponible", s: "ok", detail: "Dites « LASSAY » pour démarrer une session" },
  { name: "Salle 6566", status: "Réservée 14 h", s: "ok", detail: "Groupe d'études énergie · prise de notes programmée" },
  { name: "Bibliothèque", status: "Hors ligne", s: "off", detail: "Maintenance du point d'accès — retour prévu lundi" },
  { name: "Bureau 4212", status: "Disponible", s: "ok", detail: "Point d'accès personnel · mode confidentiel" },
];

/** Réponse simulée si le backend est injoignable (démo hors ligne). */
export function cannedAnswer(): { text: string; sources: Source[] } {
  return {
    text:
      "⚠️ Mode démonstration : le backend est injoignable, cette réponse est simulée.\n\n" +
      "Trois amendements principaux ont été adoptés en commission des finances sur la première partie du PLF 2026 :\n" +
      "- Amendement I-CF482 (rapporteur général) — relèvement du plafond de la décote de l'impôt sur le revenu pour les foyers modestes.\n" +
      "- Amendement I-CF317 — prorogation d'un an du crédit d'impôt pour la rénovation énergétique des bâtiments communaux.\n" +
      "- Amendement I-CF529 — demande de rapport sur le rendement de la taxe sur les services numériques.\n\n" +
      "La commission a rejeté 41 autres amendements portant sur le même article.",
    sources: [
      { label: "Rapport n° 1680 — Commission des finances" },
      { label: "Amendement I-CF482" },
      { label: "Dossier législatif PLF 2026" },
    ],
  };
}
