# Portfolio — Hala Alami Chentoufi

Portfolio innovant avec scène 3D interactive (React Three Fiber), inspiré des portfolios CV marketing digital sur Behance.

## Fonctionnalités

- Hero avec animation 3D (sphères, anneau, particules)
- Sections : À propos, Compétences, Projets, Contact
- Design sombre, dégradés violet/cyan/rose
- Animations au scroll (Framer Motion)
- Responsive mobile & desktop

## Prérequis

- [Node.js](https://nodejs.org/) 18+ (avec npm)

## Installation

```bash
cd Protfoliohala
npm install
npm run dev
```

Ouvrez http://localhost:5173 dans votre navigateur.

## Personnalisation

Modifiez vos informations dans `src/data/content.ts` :

- Email, localisation, formation
- Texte à propos
- Compétences et projets

## Build production

```bash
npm run build
npm run preview
```

Les fichiers statiques seront dans le dossier `dist/` (déployable sur Vercel, Netlify, GitHub Pages).

## Stack

- React 18 + TypeScript
- Vite
- Three.js / React Three Fiber / Drei
- Framer Motion
