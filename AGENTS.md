# Repository Instructions

## Setup And Checks

- This repository uses Yarn v1 (`yarn.lock`). Install dependencies with `yarn install`.
- Run all specs once with `yarn test` (Vitest, configured via `vitest.config.mjs` matching `spec/**/*-spec.js`).
- Run tests in watch mode with `yarn test:watch`.
- Run one spec file with `yarn test spec/lucky-case-string-spec.js` (replace the path as needed).
- Validate the optional TypeScript definitions (both non-augmented core API and opt-in `String.prototype` augmentation) with `yarn typecheck`.
- There are no configured lint or formatter scripts.

## Architecture And Tests

- `src/lucky-case/lucky-case.js` is the main CommonJS implementation exported as `lucky-case`; `src/lucky-case/string.js` is the opt-in `lucky-case/string` entry point and globally monkey-patches `String.prototype` when required.
- Optional TypeScript declarations live alongside the source: `src/lucky-case/lucky-case.d.ts`, `src/lucky-case/string.d.ts`, and `src/lucky-case/custom-errors/*.d.ts`. Do not reference `string.d.ts` from `lucky-case.d.ts` so `String` augmentation stays opt-in.
- Static API behavior belongs in `spec/lucky-case-spec.js`; monkey-patched behavior belongs in `spec/lucky-case-string-spec.js`; isolated browser bundle checks belong in `spec/dist-bundle-spec.js`; TypeScript declaration tests live in `spec/types/`.
- `string.js` duplicates method declarations in its `//<!-- DOC -->//` JSDoc-only block and in the real `Object.assign` patch below it. Keep both sections, the static API, and the `.d.ts` files in sync when changing the public API.
- Inside `string.js` `Object.assign` methods, pass `String(this)` (not raw `this`) to `LuckyCase.*` so sloppy-mode boxed `String` objects are unboxed to primitive strings.

## Generated And Release Files

- `yarn build` bundles and minifies `dist/` with Terser (`scripts/build.js`) without changing the version.
- `yarn build:release` runs `node scripts/build.js --bump`: it increments the patch version in both `package.json` and `LuckyCase._version`, then rewrites tracked bundles in `dist/`.
- The build concatenates source and strips exact `//<!-- MODULE -->//` and `//<!-- DOC -->//` blocks for browser bundles; preserve those markers and their intent.
- `yarn doc` rewrites the tracked Markdown API references in `doc/`. Regenerate docs only when JSDoc-facing API changes, then inspect the generated diff.
