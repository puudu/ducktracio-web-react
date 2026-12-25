# AGENTS.md

Ducktracio game developer landing page. Next.js 16 App Router + React 19 + TypeScript 6 + Tailwind CSS 4. Requires Node 26 LTS (`.nvmrc`; run `nvm use`).

## Commands

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`, next/core-web-vitals)
- `npm run typecheck` — TypeScript without emitting (run `npm run build` first on a clean checkout to generate the route types)
- No test framework is configured.

## Project structure

```
src/
  app/          # Next.js App Router pages
    page.tsx              # EN home
    es/page.tsx           # ES home
    games/page.tsx        # EN all games
    games/[id]/page.tsx   # EN game detail (SSG via generateStaticParams)
    es/games/             # ES mirrors of above
    privacy-policy/       # EN privacy policy
    es/privacy-policy/    # ES privacy policy
  components/   # React components (Navbar, GameList, Game, etc.)
  getTranslations.js  # Manual i18n helper — returns locale object by language code
  locales/en.js, es.js  # UI strings (CommonJS modules)
public/
  locales/gamesInfo_en.json, gamesInfo_es.json  # Game data (fetched client-side by GameList)
  img/          # Static images (logos, game assets)
```

## i18n (manual)

There is no i18n library; it is entirely manual:
- UI strings: `src/locales/{en,es}.js` — plain JS objects, accessed via `getTranslations(language)`.
- Game data: `public/locales/gamesInfo_{en,es}.json` — fetched at runtime by the `GameList` client component.
- Language is threaded through as a `language` prop to components; there is no locale routing middleware.
- English is the default at `/`. Spanish pages are duplicated under `/es/`.

When adding content, you must update **both** locale files (`en.js` / `es.js`) and **both** JSON data files. The EN and ES page components are separate files (not parameterized), so new pages/routes need a mirror under `src/app/es/`.

## Routing

Routes are manually duplicated per language — there is no locale middleware or `next.config.js` locale config. Language switching is handled in `Navbar.tsx` by constructing URLs manually.

## Style

- Tailwind CSS 4, configured in CSS (`src/app/globals.css`; there is no `tailwind.config`), with Prettier plugin (`prettier-plugin-tailwindcss`) for automatic class sorting.
- Prettier config: 4-space indent, double quotes, semicolons, trailing commas (es5). See `.prettierrc`.
- Path alias: `@/*` → `./src/*`.
- Font: Lexend (via `next/font/google`, loaded in `src/app/layout.tsx`).
- Icons: FontAwesome (`@fortawesome/react-fontawesome`).

## Gotchas

- `GameList` is a `"use client"` component that fetches game data via `fetch()` at runtime — it reads from `public/locales/`. The dynamic game pages (`games/[id]`) import the JSON directly at build time.
- Keep `typescript` below 6.1 and `eslint` on 9.x until `eslint-config-next` and its plugins support newer majors (check their `peerDependencies`).
- Game detail pages use `generateStaticParams` for static generation — new games added to the JSON files will get pages at build time.
- No env files, no CI config, no test suite.
