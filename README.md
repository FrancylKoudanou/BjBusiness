# BJ Business — Plateforme de Sourcing Chine–Afrique (Version 1)

Fondations full-stack de la plateforme de sourcing direct Chine–Afrique **BJ Business**.

## Architecture du projet

```text
BjBusiness_website/
├── frontend/                  # Application React + Vite + TypeScript + Tailwind CSS
│   ├── public/images/         # Logo SVG, stickers/illustrations vectorielles & portrait hero
│   └── src/
│       ├── design-system/     # Tokens typographiques, palette et classes .bj-*
│       ├── styles/            # Feuille globale Tailwind + Design System
│       ├── components/
│       │   ├── layout/        # TopBrandBar, FloatingNavbar, SecondaryPageShell, Footer
│       │   ├── sections/      # OrbitHero, HowItWorksSection, QuoteSection, PromiseSection, CorridorPage
│       │   ├── modals/        # ContactDrawer (bouton "Prendre contact")
│       │   └── ui/            # BjLogo, VectorStickers
│       ├── hooks/             # Navigation SPA (landing sections + pages secondaires)
│       └── services/          # Client HTTP vers l'API Express (/api/*)
├── backend/                   # API Node.js + Express
│   └── src/
│       ├── config/            # Configuration environnement
│       ├── db/schema.sql      # Schéma PostgreSQL préparé pour la V2 (Auth & Dashboard)
│       ├── repositories/      # Stockage JSON local V1 (remplaçable par pg en V2)
│       └── routes/            # /api/health, /api/platform, /api/quotes, /api/contact
└── images/                    # Dossier médias source
```

## Design System

- **Ivoire chaud** `#F4F0E8` : Fond principal
- **Noir profond** `#202522` : Textes, contrastes & dock
- **Orange terre** `#E76A38` : Actions, accents & logo
- **Blanc** `#FFFFFF` : Cartes et contrastes lumineux
- **Polices** : `Sora` / `Manrope` (Titres), `Inter` (Textes), `IBM Plex Mono` (Chiffres & indices)

## Installation et démarrage local

### 1. Image de la Hero section
Placez votre portrait détouré `hero-man.webp` dans :
`frontend/public/images/hero-man.webp`

### 2. Backend (Node.js + Express)
```powershell
cd backend
copy .env.example .env
npm install
npm run dev
```
L'API écoute par défaut sur `http://localhost:4000`.

### 3. Frontend (React + Vite + Tailwind CSS)
```powershell
cd frontend
npm install
npm run dev
```
L'application est accessible sur `http://localhost:5173`.
