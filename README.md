# tlee08.github.io

Single-page application built with:

- [React](https://react.dev) 19
- [React Router](https://reactrouter.com) 8 (framework mode, SPA — `ssr: false`)
- [Mantine](https://mantine.dev) 9
- [Zustand](https://zustand.docs.pmnd.rs) 5
- [Vite](https://vite.dev) 8

Deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Scripts

- `pnpm dev` — start the dev server
- `pnpm build` — type-safe production build to `build/client` (then copies `index.html` → `404.html` and adds `.nojekyll` for GH Pages SPA fallback)
- `pnpm typecheck` — regenerate route types and type-check
- `pnpm lint` — run oxlint

## Structure

```
app/
  root.tsx          # Mantine provider + document shell
  routes.ts         # route config (file-based)
  entry.client.tsx  # client hydration entry
  routes/           # route modules (layout, home, about)
  stores/           # zustand stores
public/             # static assets (favicon, etc.)
```
