# Contributing

Thanks for considering a contribution! This project values simplicity above all.

## Guidelines

- **Keep it small**: No frameworks, no build steps, no complexity
- **Vanilla only**: HTML/CSS/JS — no TypeScript, React, Vue, etc.
- **No new dependencies**: Use what's already there (Electron, Tailwind CDN)
- **Test manually**: No test suite exists — verify your changes work in the app

## Development

```bash
npm install
npm run dev
```

## Making Changes

1. Edit `index.html` for UI/logic changes
2. Edit `main.js` for Electron main process changes
3. Edit `preload.js` for IPC bridge changes
4. Run `npm run dev` to test
5. Build with `npm run build` to verify packaging

## What Not to Add

- Build tools (Vite, Webpack, etc.)
- UI frameworks (React, Vue, Svelte, etc.)
- State management libraries
- CSS frameworks beyond Tailwind CDN
- Backend/database integrations
- Cloud sync, accounts, auth

The goal: a single HTML file that works as a desktop app.

## Pull Requests

- One feature/fix per PR
- Keep diffs minimal
- Update README if user-facing changes
- No need for conventional commits — clear messages suffice