# Laboratorio simulazioni 2024/2026

SPA Vite + React + TypeScript per svolgere 10 simulazioni d'esame Fullstack Developer. Le sessioni, incluse quelle completate, vengono salvate automaticamente nel `localStorage` del browser.

## Sviluppo locale

```bash
npm install
npm run dev
```

## Verifica e build

```bash
npm run lint
npm run build
npm run preview
```

La build statica viene generata nella cartella `dist`.

## Pubblicazione su Vercel

Importare il repository GitHub in Vercel e usare le impostazioni rilevate automaticamente per Vite:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Non sono richiesti backend, variabili d'ambiente o un file `vercel.json`.
