# Nomad prototypes

Clickable UI prototypes for [Nomad](https://nomadtta.kz), the table tennis academy, and the rating platform at `rating.nomadtta.kz`. This repo is not the production codebase. It exists so new screens can be tried in the browser before they are built for real.

The interface is Russian by default, with draft Kazakh and English. Every visible string lives in `src/i18n`.

## Stack

Vite, React, TypeScript and React Router, with plain CSS. There is no backend. Example tournaments live in `src/mocks` and are labelled as sample data.

Vite is enough for a static prototype: `npm run build` emits a `dist/` folder any static host can serve, and a screen is one route plus a component. A typed dictionary keeps Russian, Kazakh and English in sync without a translation runtime.

## Run

```bash
npm install
npm run dev
```

The dev server is [http://127.0.0.1:4731](http://127.0.0.1:4731).

```bash
npm run build
npm run preview
```

## Screens

| Route | What it is |
| --- | --- |
| `/` | Role chooser «Я хочу…» |
| `/tournaments` | Tournament list with working filters on example data |
| `/_screens` | Index of built and planned screens |

Any other route from the map opens a styled placeholder, «Страница в работе», with the route and why it exists. Links on that page keep every endpoint within four clicks of a role card.

## Add a screen

1. Add the route to `src/mocks/sitemap.ts` (`built` or `planned`, parent, click depth).
2. Add `title` and `purpose` in `src/i18n/ru.ts`, `kk.ts` and `en.ts`. TypeScript fails the build if a locale is missing a key.
3. If the screen is real, add a route in `src/App.tsx` and a page component. Leave it `planned` and the placeholder picks it up.
4. Reuse `PageBackground`, `Header`, `GlassCard` and the tokens in `src/styles/tokens.css`. Do not invent a second background.

## Language

The header pill shows `RU`, `KZ` or `EN`. The choice is stored in `localStorage` (`nomad.proto.lang`) and written to `<html lang>` (`ru`, `kk`, `en`).

Kazakh and English are **draft translations** and still need a native-speaker review. Russian copy on `/` and `/tournaments` follows the approved mockups.

Oswald and Inter are self-hosted and include Cyrillic plus Cyrillic Extended, so Kazakh headings stay in Oswald.

## Background

The page canvas is only `PageBackground`: `#071427` and one soft orange glow at about 7% opacity. Hall photos were removed by the owner on 7 Dec 2026.

## Example data

`src/mocks/tournaments.ts` is not a live calendar. “Today” is pinned to 7 December 2026 so the December mock does not drift. The page says so in the disclaimer.

## Docs

`docs/` holds the prototype map and the product notes this UI was built from. `AGENTS.md` is the convention file for the next person or agent.
