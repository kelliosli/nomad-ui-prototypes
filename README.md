# Nomad prototypes

Clickable UI prototypes for [Nomad](https://nomadtta.kz), the table tennis academy in Astana, and the amateur rating platform at `rating.nomadtta.kz`. This repository is not the production app. It is a browser you can click through before a screen is built for real.

The work here is visual and structural: layout, copy, navigation, and example data. Nothing in this repo calculates a rating, takes payment, or talks to a live calendar.

The interface is Russian by default, with draft Kazakh and English beside it. Every visible string lives in `src/i18n`.

## What the prototype is doing

Two screens are built. Everything else on the map is a styled placeholder so a path never dead-ends.

**Home (`/`)** introduces the platform, then offers six ways in.

The top block is the approved line:

> Nomad — настольный теннис в одном месте
>
> Турниры, рейтинг, тренировки и бронь столов для игроков, тренеров и клубов Казахстана.

Under that, **«Я хочу…»** is a small heading in the brand orange (`#ff6b1a`), the same orange as «Войти». It does not compete with the title. The muted line under it is «Выберите, с чего начать на платформе».

Six glass cards follow, in two groups:

| Card | Goes to | Cue |
| --- | --- | --- |
| Играть | `/tournaments` | Button «Записаться на турнир». No arrow. |
| Тренироваться | `/train` | Orange arrow in a thin circle, top right |
| Бронировать | `/booking` | Same arrow |
| Проводить | `/organize` | Same arrow |
| Тренировать | `/coach` | Same arrow |
| Управлять клубом | `/club-admin` | Same arrow |

The arrow is decorative (`aria-hidden`). The whole card is one link. On a pointer that can hover, the card lifts a few pixels and the arrow shifts right. `prefers-reduced-motion` turns that motion off. The labels above are the current copy; card naming is still open, so they are not renamed unless the owner asks.

A quiet link under the cards, «Или просто посмотреть рейтинг», goes to the planned rating table.

**Tournaments (`/tournaments`)** is a December 2026 calendar of made-up events in Astana. Filters cover status, list or month, tournaments or leagues, city, and open seats. There is no search field. One entry fee per tournament; seats and the waitlist are per category. The page says the data is an example, and “today” is pinned to 7 December 2026 so the mock does not drift.

**`/_screens`** lists every route, built or planned.

Any other path from `src/mocks/sitemap.ts` opens «Страница в работе»: the route, why it exists, and the next links. Every endpoint stays within four clicks of a role card.

## Stack

Vite, React 19, TypeScript, and React Router. Styles are plain CSS. There is no backend and no component library.

`npm run build` typechecks, then writes a static `dist/` folder. A screen is one route plus a component. A typed dictionary keeps Russian, Kazakh, and English in sync: if a locale misses a key, the build fails.

## Run

```bash
npm install
npm run dev
```

The dev server is [http://127.0.0.1:4731](http://127.0.0.1:4731). The port is fixed.

```bash
npm run build
npm run preview
```

Preview uses the same host and port.

## Layout

Tokens live in `src/styles/tokens.css`.

- Page background `#071427`, raised card `#0e1c34`, accent `#ff6b1a`, hover `#ff8236`, muted `#5d6676`.
- Display face Oswald, body Inter. Both are self-hosted under `public/fonts`, with Cyrillic and Cyrillic Extended, so Kazakh headings stay in Oswald.
- Glass cards: dark slate fill, 1px translucent border, 28px radius, an outlined orange number clipped at the bottom right. The «Играть» card adds an orange wash.
- The page background is only `src/components/PageBackground.tsx`: `public/bg-desktop` from 640px, `public/bg-mobile` below that (webp, jpg fallback). Do not add a second background.

Breakpoints: under 640, 640–1023, 1024 and up. Under 640 the header stays one row: logo, menu on inner pages, language code, short club label, sign-in.

Check `/` and `/tournaments` at 390px and 1440px, and at 360px when a card title changes. Long Kazakh and English titles wrap inside the card. They do not widen the page.

## Add a screen

1. Register it in `src/mocks/sitemap.ts` with a parent and a click depth from `/`.
2. Add the same `title` and `purpose` in `src/i18n/ru.ts`, `kk.ts`, and `en.ts`.
3. Leave the status `planned` and the placeholder renders it. Wire a page in `src/App.tsx` only when the status is `built`.
4. Reuse `PageBackground`, `Header`, `GlassCard`, and the tokens. No user-facing string in a component.

## Language

The header pill shows `RU`, `KZ`, or `EN`. The choice is stored in `localStorage` (`nomad.proto.lang`) and written to `<html lang>` (`ru`, `kk`, `en`).

Russian is the source. Kazakh and English in this repo are **drafts** until a native speaker signs them off. Approved Russian on the home hero is used verbatim.

## Example data

Files in `src/mocks` are examples. New files should say so in a comment. Do not present them as the live calendar.

## Docs

`docs/` holds the screen map, the click budget, and the product notes this UI was built from. `AGENTS.md` is the short convention file for the next change.
