# Developer documentation
This documentation is not for using but for developing this library.

## Setup
Install dependencies with Yarn v1:
```bash
yarn install
```

## Scripts
- `yarn test` — Run all Vitest specs once (`spec/**/*-spec.js`).
- `yarn test:watch` — Run Vitest in watch mode.
- `yarn test spec/lucky-case-string-spec.js` — Run a single spec file.
- `yarn typecheck` — Type-check both the core API (`lucky-case`) and opt-in `String.prototype` augmentation (`lucky-case/string`) using TypeScript.
- `yarn build` — Bundle and minify `dist/` with Terser without bumping the version.
- `yarn build:release` — Increment the patch version in `package.json` and `LuckyCase._version`, then rebuild `dist/`.
- `yarn doc` — Regenerate Markdown API references in `doc/` from JSDoc comments.
