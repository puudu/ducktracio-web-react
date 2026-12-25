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
  app/          # Next.js App Router
    (en)/                 # English pages, served without prefix (/, /games, ...)
    es/                   # Spanish mirrors, served under /es
      layout.tsx          # One root layout per language (sets <html lang>)
      not-found.tsx, [...rest]/  # 404 page in each language
      games/[id]/         # Game detail (SSG via generateStaticParams)
    og/[language]/[slug]/ # Social images (1200x630), generated at build time
    sitemap.ts, robots.ts
  components/   # React components (RootDocument, Navbar, GameList, Game, etc.)
  lib/
    games.ts    # Game type, getGames(language), getGame(language, id)
    language.ts # Language type, localizedPath()
    seo.ts      # SITE_URL, buildMetadata() — use it for the metadata of every page
    ogImage.tsx # Social image template
  assets/       # Lexend font files for the social images
  getTranslations.js  # Manual i18n helper — returns locale object by language code
  locales/en.js, es.js  # UI strings (CommonJS modules)
public/
  locales/gamesInfo_en.json, gamesInfo_es.json  # Game data (imported at build time)
  img/          # Static images (logos, game assets)
```

## i18n (manual)

There is no i18n library; it is entirely manual:
- UI strings: `src/locales/{en,es}.js` — plain JS objects, accessed via `getTranslations(language)`.
- Game data: `public/locales/gamesInfo_{en,es}.json` — imported at build time through `src/lib/games.ts`.
- Language is threaded through as a `language` prop to components; there is no locale routing middleware.
- English is the default at `/` (route group `(en)`). Spanish pages are duplicated under `/es/`.

When adding content, you must update **both** locale files (`en.js` / `es.js`) and **both** JSON data files. The EN and ES page components are separate files (not parameterized), so new pages/routes need a mirror under `src/app/es/`.

## Routing

Routes are manually duplicated per language — there is no locale middleware or `next.config.js` locale config. Language switching is handled in `Navbar.tsx` by constructing URLs manually.

## Style

- Tailwind CSS 4, configured in CSS (`src/app/globals.css`; there is no `tailwind.config`), with Prettier plugin (`prettier-plugin-tailwindcss`) for automatic class sorting.
- Prettier config: 4-space indent, double quotes, semicolons, trailing commas (es5). See `.prettierrc`.
- Path alias: `@/*` → `./src/*`.
- Font: Lexend (via `next/font/google`, loaded in `src/components/RootDocument.tsx`).
- Icons: FontAwesome (`@fortawesome/react-fontawesome`).

## Gotchas

- To add a game, add it to **both** JSON files with the same `id`. Its page, sitemap entry and social image are generated at build time. The cover must be a PNG. `screenshots` accepts images and `.mp4` videos (use them instead of GIFs).
- If the production domain changes, update `SITE_URL` in `src/lib/seo.ts` and the text in `src/lib/ogImage.tsx`.
- Each language has its own root layout, so switching language does a full page load.
- Keep `typescript` below 6.1 and `eslint` on 9.x until `eslint-config-next` and its plugins support newer majors (check their `peerDependencies`).
- Game detail pages use `generateStaticParams` for static generation — new games added to the JSON files will get pages at build time.
- No env files, no CI config, no test suite.
