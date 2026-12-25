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
next.config.ts  # Redirects and rewrites that keep English URLs without prefix
src/
  app/          # Next.js App Router
    [lang]/               # Every page, once for all languages
      layout.tsx          # Root layout (sets <html lang>)
      page.tsx            # Home
      games/, games/[id]/ # Game list and game detail (SSG)
      privacy-policy/
      not-found.tsx, [...rest]/  # 404 page
    og/[language]/[slug]/ # Social images (1200x630), generated at build time
    sitemap.ts, robots.ts
  components/   # React components (Navbar, GameList, Game, etc.)
  data/games.ts # All the games, with their texts in every language
  lib/
    games.ts    # getGames(language), getGame(language, id)
    language.ts # languages, defaultLanguage, localizedPath()
    getLanguage.ts # Language of the current page (server components only)
    seo.ts      # SITE_URL, buildMetadata() — use it for the metadata of every page
    ogImage.tsx # Social image template
  assets/       # Lexend font files for the social images
  getTranslations.ts  # Returns the UI strings of a language
  locales/en.ts, es.ts  # UI strings
public/img/     # Static images (logos, game assets)
```

## i18n (manual)

There is no i18n library.
- English is served without prefix (`/games`) and Spanish under `/es` (`/es/games`). Internally every page is in `src/app/[lang]`; `next.config.ts` rewrites `/games` to `/en/games` and redirects `/en/games` to `/games`.
- Server components read the language with `getLanguage()` and pass it to client components as a `language` prop. Layouts and not-found pages use `getLanguageOrDefault()`.
- Write internal links with `localizedPath(language, "/games")`.
- UI strings: `src/locales/{en,es}.ts`, accessed via `getTranslations(language)`. `en.ts` defines the keys; the build fails if another language lacks one.

## Common tasks

- **Add a game:** add it once to `src/data/games.ts`. Its pages, sitemap entries and social images are generated at build time.
- **Add a page:** create it in `src/app/[lang]/`, export `generateMetadata` using `buildMetadata()`, and add its path to `src/app/sitemap.ts`.
- **Add a language:** add it to `languages` in `src/lib/language.ts`, create `src/locales/<code>.ts` and follow the type errors. Also update `languageUrls` and `locale` in `src/lib/seo.ts`, and the language switch in `Navbar.tsx`, which assumes two languages.

## Style

- Tailwind CSS 4, configured in CSS (`src/app/globals.css`; there is no `tailwind.config`), with Prettier plugin (`prettier-plugin-tailwindcss`) for automatic class sorting.
- Prettier config: 4-space indent, double quotes, semicolons, trailing commas (es5). See `.prettierrc`.
- Path alias: `@/*` → `./src/*`.
- Font: Lexend (via `next/font/google`, loaded in `src/app/[lang]/layout.tsx`).
- Icons: FontAwesome (`@fortawesome/react-fontawesome`).

## Gotchas

- Game covers must be PNG. `screenshots` accepts images and `.mp4` videos (use them instead of GIFs).
- If the production domain changes, update `SITE_URL` in `src/lib/seo.ts` and the text in `src/lib/ogImage.tsx`.
- After changing the rules in `next.config.ts`, check that unknown URLs (`/nope`, `/es/nope`, `/ES`, `/og`) still return 404.
- Keep `typescript` below 6.1 and `eslint` on 9.x until `eslint-config-next` and its plugins support newer majors (check their `peerDependencies`).
- No env files, no CI config, no test suite.
