# Contributing

Read `AGENTS.md` for the full conventions. The short version:

- Tokens live in `src/styles/tokens.css`. The page background is `PageBackground` only: navy `#071427`, `public/bg-desktop` from 640px, `public/bg-mobile` below that.
- New screens go in `src/mocks/sitemap.ts`, then in `src/i18n/ru.ts`, `kk.ts` and `en.ts`. A `planned` screen becomes the «in progress» placeholder automatically.
- Russian is the UI source. Kazakh and English here are drafts for a native-speaker review.
- Example data stays in `src/mocks` and is labelled as an example. One fee per tournament, seats per category.
- Any screen on the map should be reachable in four clicks or fewer from a role card on `/`.
- `npm run build` before you hand the branch on.
