# Qu'est-ce qu'on mange froid ?

Projet WebApp DIVTEC 2026–2027 réalisé par Ozan et Loris.
Une application de recettes froides à partir des ingrédients disponibles dans un frigo virtuel.

## Démarrage local

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Le projet utilise Vue 3, Vuetify, Vite, Pinia et Vue Router, en JavaScript.

## Vérification

```sh
npm run lint
npm run build
```

## Collaboration

- `main` : production (Vercel).
- `develop` : intégration des fonctionnalités.
- Créer une branche `feature/nom-fonctionnalite` depuis `develop`.
- Ouvrir une Pull Request vers `develop`, puis demander la review de l'autre membre du groupe.
- Après validation, ouvrir une Pull Request de `develop` vers `main` pour une nouvelle version.

Le déploiement cible Vercel avec Vite (`npm run build`, dossier `dist`).
