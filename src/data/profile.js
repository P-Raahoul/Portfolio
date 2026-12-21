// ─────────────────────────────────────────────────────────────
//  Toutes les infos du portfolio sont ici.
//  Modifie ce fichier pour changer les textes, sans toucher aux composants.
//  Infos reprises de ton CV (déc. 2026).
// ─────────────────────────────────────────────────────────────

export const player = {
  pseudo: 'RAAHOUL PANDOURANGAME',
  nom: 'Raahoul Pandourangame',
  classe: 'Dev & Analyste', // « classe » du personnage
  niveau: 'L3 MITIC',
  accroche:
    "Étudiant en L3 MITIC et diplômé d'un BTS SIO, je fais le lien entre les besoins métier et le développement. Passionné par l'univers du jeu vidéo, j'aime créer des expériences claires, interactives et bien pensées.",
  localisation: 'Étampes (91) · Île-de-France',
  dispo: 'Recherche un stage alterné de 12 mois',
  rythme: '1 semaine en cours / 1 semaine en entreprise',
  objectif: 'Devenir Business Analyst',
  email: 'raahoul.pandourangame@gmail.com',
  github: 'https://github.com/P-Raahoul',
  linkedin: 'https://www.linkedin.com/in/raahoul-pandourangame-19a3a8331',
  langues: 'Français, tamoul · Anglais B2',
  cv: '', // ex : '/cv-raahoul.pdf' (mets le PDF dans le dossier public/)
}

// Les « stats » du personnage (valeur sur 100)
export const stats = [
  { label: 'Développement web', value: 80 },
  { label: 'Analyse & données', value: 75 },
  { label: 'Tests & recette', value: 65 },
  { label: 'Bases de données', value: 65 },
  { label: 'Réseaux & cybersécurité', value: 50 },
]

export const about = [
  "Depuis toujours, je m'intéresse au fonctionnement des systèmes informatiques et à la création de solutions qui répondent vraiment aux besoins des utilisateurs.",
  "Après un BTS SIO, je poursuis en Licence 3 MITIC (Management de l'innovation des services et numérique) à l'Université Gustave Eiffel, pour évoluer à l'interface entre les métiers et les équipes techniques.",
  "Mes stages en Inde et à Paris m'ont appris à analyser une documentation technique, corriger des anomalies, structurer des données et livrer des interfaces en production.",
  "Mon objectif : devenir Business Analyst. Comprendre les besoins des équipes métier, les traduire en spécifications claires, accompagner les développeurs et valider le résultat en recette. Mon profil technique m'aide à parler les deux langages.",
]

// Le parcours, affiché comme une suite de niveaux (du plus récent au plus ancien)
export const quests = [
  {
    niveau: 'NIV. 03',
    titre: 'Licence 3 MITIC',
    lieu: 'Université Gustave Eiffel',
    periode: '2026 — 2027',
    statut: 'en cours',
    texte: "Management de l'innovation des services et numérique : analyse des besoins, gestion de projet et transformation numérique.",
  },
  {
    niveau: 'NIV. 02',
    titre: 'BTS SIO',
    lieu: 'Lycée Geoffroy Saint-Hilaire, Étampes',
    periode: '2024 — 2026',
    statut: 'terminé',
    texte: "Services informatiques aux organisations : développement d'applications, programmation objet en Java, bases de données (SQL, JDBC), réseaux et cybersécurité.",
  },
  {
    niveau: 'NIV. 01',
    titre: 'Bac STI2D — option SIN',
    lieu: 'Lycée Geoffroy Saint-Hilaire, Étampes',
    periode: '— 2024',
    statut: 'terminé',
    texte: 'Systèmes d\u2019information et numérique : premières bases en électronique, réseaux et programmation.',
  },
]

// Expériences pro (stages et jobs)
export const stages = [
  {
    titre: 'Développeur · Stage',
    entreprise: 'Carte Blanche Partenaires',
    lieu: 'Paris',
    periode: 'Janv. — fév. 2026',
    points: [
      "Analyse de la documentation d'une API, recensement des anomalies et remontée au prestataire.",
      "Développement d'une application Angular / TypeScript depuis des maquettes Figma : mock d'API, routing dynamique, interface responsive.",
      'Correction d\u2019erreurs critiques de routage et intégration HTML/CSS dans un CMS Drupal en production.',
    ],
  },
  {
    titre: 'Développeur · Stage',
    entreprise: 'Infinite Computer Solutions',
    lieu: 'Bangalore, Inde',
    periode: 'Mai — juin 2025',
    points: [
      'Analyse et traitement de données pour identifier les fichiers en doublon.',
      "Conception d'un algorithme de détection et de regroupement de données similaires.",
    ],
  },
  {
    titre: 'Caissier',
    entreprise: 'Intermarché',
    lieu: 'Étampes',
    periode: 'Depuis sept. 2025',
    points: ['Accueil et conseil client, gestion et clôture de caisse.'],
  },
]

// Compétences, rangées comme un inventaire
export const inventory = [
  { categorie: 'Développement', items: ['JavaScript', 'TypeScript', 'Vue.js', 'Angular', 'Java', 'Python', 'HTML / CSS', 'Drupal'] },
  { categorie: 'Données', items: ['SQL', 'MongoDB', 'Power BI', 'Excel'] },
  { categorie: 'Outils', items: ['Pack Office (Excel, Word, PowerPoint)', 'Git / GitHub', 'Figma', 'Linux', 'VS Code', 'Cisco Packet Tracer'] },
  { categorie: 'Méthodes', items: ['Analyse des besoins', 'Tests & recette', 'POO', 'Travail en équipe'] },
]

// Projets / TP, affichés comme des missions
export const missions = [
  {
    titre: 'Ce portfolio',
    type: 'Projet perso',
    texte: 'Portfolio en Vue.js sur le thème du jeu vidéo : composants réutilisables, animations légères et contenu séparé dans un fichier de données.',
    tags: ['Vue.js', 'Vite', 'CSS'],
    lien: 'https://github.com/P-Raahoul',
  },
  {
    titre: 'SIO-CHAT',
    type: 'Projet perso',
    texte: 'Réseau social web fullstack : gestion des comptes et des messages avec MongoDB Atlas, statuts des utilisateurs en temps réel.',
    tags: ['Fullstack', 'MongoDB Atlas', 'Temps réel'],
    lien: '',
  },
  {
    titre: 'Application Angular',
    type: 'Stage',
    texte: "Application construite à partir de maquettes Figma chez Carte Blanche Partenaires : formulaire de saisie, mock d'API et routing vers 3 cas d'usage.",
    tags: ['Angular', 'TypeScript', 'Figma'],
    lien: '',
  },
  {
    titre: 'Détection de doublons',
    type: 'Stage',
    texte: 'Algorithme de détection et de regroupement de fichiers similaires, réalisé chez Infinite Computer Solutions en Inde.',
    tags: ['Algorithmique', 'Données'],
    lien: '',
  },
  {
    titre: 'Gestion de répertoire',
    type: 'SLAM · TP5',
    texte: "Application de gestion d'un répertoire de contacts avec interface graphique.",
    tags: ['Java', 'Interface graphique'],
    lien: '',
  },
  {
    titre: 'Connexion base de données',
    type: 'SLAM · TP8',
    texte: "Accès et manipulation d'une base de données depuis une application Java via JDBC.",
    tags: ['Java', 'JDBC', 'SQL'],
    lien: '',
  },
  {
    titre: 'Bases de la POO',
    type: 'SLAM · TP3',
    texte: 'Classes, objets, héritage et encapsulation en Java.',
    tags: ['Java', 'POO'],
    lien: '',
  },
  {
    titre: 'Utilisateurs et droits',
    type: 'Réseaux · TP3',
    texte: 'Création et gestion des utilisateurs, groupes et permissions sur un système.',
    tags: ['Systèmes', 'Sécurité'],
    lien: '',
  },
  {
    titre: 'Utilisation malveillante d\u2019un SI',
    type: 'Cyber · TP4',
    texte: "Analyse des risques liés à une utilisation malveillante d'un système d'information et des mesures de protection.",
    tags: ['Cybersécurité'],
    lien: '',
  },
]

// Certifications, affichées comme des succès débloqués
export const achievements = [
  { titre: 'Python', source: 'OpenClassrooms', icone: 'PY' },
  { titre: 'JavaScript', source: 'OpenClassrooms', icone: 'JS' },
  { titre: 'Vue.js', source: 'OpenClassrooms', icone: 'VU' },
  { titre: 'React', source: 'OpenClassrooms', icone: 'RE' },
  { titre: 'ChatGPT & IA', source: 'OpenClassrooms', icone: 'AI' },
]
