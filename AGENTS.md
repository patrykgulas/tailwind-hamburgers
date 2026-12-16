# AGENTS.md

Guidance for AI coding agents working in this repository. Humans are welcome too.

## What this is

`tailwind-hamburgers` is a **Tailwind CSS v4 plugin** that adds animated hamburger menu icons. It has no runtime dependencies; `tailwindcss >=4` is a peer dependency. Version 1 (Tailwind v3, `tailwind.config.js`) is no longer developed here.

## Layout

npm workspaces + Turborepo:

- `package/`: the published plugin (CommonJS, no build step).
  - `index.js`: registers `.tham` base styles and the `tham-e-*`, `tham-w-*` and `tham-speed-*` utilities.
  - `base.js`: structure and sizing. Every dimension derives from `--tham-w` (bar thickness and gap are width / 8, height is width × 5/8).
  - `types/*.js`: one file per effect, each exporting a function that returns CSS-in-JS for `&.tham` and `&.tham.tham-active`. `types/index.js` maps effect names to these.
  - `sizes.js`: named sizes. `speed.js`: named speeds, plus `withSpeed`, which rewrites every transition time as a multiple of `--tham-t`.
  - `test/`: CSS snapshot tests.
- `docs/`: the Next.js (pages router) site at https://www.patrykgulas.com/hamburgers (`basePath: "/hamburgers"`). It consumes the plugin from the workspace.
  - `lib/site.ts`: URLs, title and description used for metadata.
  - `components/Customizer.tsx` (live preview) and `components/Reference.tsx` (class tables) list every effect.
  - `public/llms.txt`: plain-text API summary for AI tools.
  - `pages/debug.tsx`: every effect at every size, dev only (404 in production).
- `README.md` (root) is the source of truth; `package/README.md` and `package/LICENSE` are copies, refreshed by `prepack`.

## Commands

```bash
npm install                     # from the repo root
npm run dev                     # docs at http://localhost:3000/hamburgers
npm test                        # plugin snapshot tests
npm run test:update             # rewrite snapshots after an intended CSS change
npm run build -w docs           # production build of the docs
```

## Conventions

- Effects are written from scratch. Don't copy animations from other hamburger libraries.
- Use only CSS custom properties derived from `--tham-w` for dimensions, never fixed pixels, so arbitrary sizes keep working.
- Write transition times in plain `s`/`ms`. `withSpeed` scales them; don't use `--tham-t` by hand in `types/`.
- In docs, write Tailwind class names out in full (no string concatenation) so the scanner generates them.

## Adding or changing an effect

1. Add `package/types/<name>.js` and register it in `package/types/index.js`.
2. Add it to `effects` in `docs/components/Customizer.tsx` and `docs/components/Reference.tsx`.
3. Document it in `README.md` (effects table and the "Notes for AI assistants" list) and `docs/public/llms.txt`.
4. Run `npm run test:update`, review the snapshot diff, and check `/hamburgers/debug` in the dev server.
5. Add a changeset: `npm run add-package`.

## Releasing

Changesets: `npm run add-package` for each change, then `changeset version` and `npm run publish-package`. Don't bump versions by hand.

## Keep in sync

The one-line description appears in `package/package.json`, `README.md`, `docs/lib/site.ts`, `docs/public/llms.txt` and the GitHub repository description. Change them together.
