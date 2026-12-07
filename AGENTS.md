# Working in this prototype

This is a clickable UI prototype for Nomad, separate from the production app. UI copy is Russian by default, with Kazakh and English beside it.

## Design tokens

Colors, type and the card fill live in `src/styles/tokens.css`.

- Background `#071427`, raised card `#0e1c34`, accent `#ff6b1a`, hover `#ff8236`, muted `#5d6676`.
- Display face Oswald, body Inter. Both are self-hosted under `public/fonts`.
- Glass cards: dark slate fill, 1px translucent border, 28px radius, outlined orange number clipped at the bottom right. The hero card adds an orange wash.
- The page background is only `src/components/PageBackground.tsx`. It is navy, the racket-and-ball image `public/bg-rackets.webp`, and one soft orange glow. Change that picture there, not on each page.

Breakpoints: under 640, 640–1023, 1024 and up.

## Add a screen

1. Register it in `src/mocks/sitemap.ts` with a parent and a click depth from `/`.
2. Add the same `title` and `purpose` keys in `src/i18n/ru.ts`, `kk.ts` and `en.ts`.
3. Build the page or leave the status `planned`. Planned routes render the placeholder.
4. Wire a real page in `src/App.tsx` only when the status is `built`.

Keep every endpoint reachable in four clicks or fewer from a role card. The placeholder lists the next links, so a dead end is a bug.

## Copy

No user-facing string in a component. Put it in the locale files. Russian is the source. Kazakh and English in this repo are drafts until a native speaker signs them off.

The language switcher stays in the header, before the club sign-in. On viewports under 640 the header stays one row: logo, menu (inner pages), language code, short club label, sign-in.

## Example data

Files in `src/mocks` are examples. Mark new files with a comment that says so. Do not present them as the live calendar. One entry fee per tournament; seats and the waitlist are per category.

## Check

`npm run build` must pass. Look at `/` and `/tournaments` at 390 and 1440, and at 360 if a card title changed. Long Kazakh and English titles wrap inside the card; they do not widen the page.
