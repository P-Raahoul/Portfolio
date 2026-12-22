# Portfolio de Raahoul (Vue 3 + Vite)

Portfolio sur le thème du jeu vidéo, en restant sobre : fiche joueur, parcours en niveaux,
compétences en inventaire, projets en missions, certifications en succès débloqués.

## Lancer le site sur ton PC

1. Installe **Node.js** (version LTS) : https://nodejs.org
2. Ouvre ce dossier dans **VS Code** (Fichier > Ouvrir le dossier…).
3. Ouvre le terminal de VS Code (`Ctrl + ù` ou Terminal > Nouveau terminal) et tape :

```bash
npm install
npm run dev
```

4. Ouvre le lien affiché (en général http://localhost:5173). La page se met à jour toute seule
   à chaque fois que tu enregistres un fichier.

Pour arrêter le serveur : `Ctrl + C` dans le terminal.

## Modifier le contenu

Presque tout se change dans **`src/data/profile.js`** : textes, parcours, stages, compétences,
projets, certifications, liens (GitHub, LinkedIn, CV). Les lignes marquées `À VÉRIFIER` sont
des suppositions à corriger.

- Couleurs et polices : en haut de `src/style.css` (variables `--accent`, `--bg`…).
- Ton CV : mets le PDF dans `public/` puis renseigne `cv: '/ton-cv.pdf'` dans `profile.js`.
- Avatar pixel art : `src/components/PixelAvatar.vue` (chaque lettre = une couleur).

## Structure

```
src/
  data/profile.js            ← le contenu
  style.css                  ← thème global
  App.vue                    ← assemble les sections
  components/
    NavBar.vue               ← menu
    HeroSection.vue          ← accueil + fiche joueur
    AboutSection.vue         ← profil
    QuestLog.vue             ← parcours et stages
    InventorySection.vue     ← compétences
    MissionsSection.vue      ← projets avec filtres
    AchievementsSection.vue  ← certifications
    ContactSection.vue       ← contact
```

## Mettre en ligne

Le site est publié automatiquement sur **https://p-raahoul.github.io/portfolio/**.
À chaque `git push` sur la branche `main`, GitHub Actions reconstruit le site et le met
en ligne en 1 à 2 minutes (onglet **Actions** du dépôt pour suivre).
