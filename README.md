# Design System

A token-driven, React + TypeScript design system monorepo.

## Structure

```
packages/
  tokens/    Source-of-truth design tokens -> CSS variables + JS
  ui/        The component library (built with Vite)
apps/
  docs/      Storybook instance documenting every component
```

## Getting started

```bash
pnpm install
pnpm build       # builds tokens, then ui, in dependency order (via Turborepo)
pnpm storybook   # launches the visual catalog at localhost:6006
pnpm test        # runs all package tests
```

## Adding or changing a component

1. Branch off `main`: `git checkout -b feat/my-component`
2. Add your component to `packages/ui/src/`, following `Button.tsx` as the
   reference pattern: typed props, `forwardRef`, a co-located `.css` file
   built from tokens (never hardcoded values), a `.stories.tsx`, and a
   `.test.tsx`.
3. Export it from `packages/ui/src/index.ts`.
4. Record the change: `pnpm changeset` — pick the affected package(s), the
   semver bump (patch/minor/major), and write a one-line summary. This file
   gets committed alongside your code.
5. Push your branch and open a PR. CI will lint, build, and test it.
6. Once merged, a "Version Packages" PR is opened automatically. Merging
   *that* PR triggers the actual npm publish.

## Updating tokens

Edit `packages/tokens/tokens.json` (color, space, radius, fontSize). Run
`pnpm --filter @design-system/tokens build` to regenerate `dist/tokens.css`
and `dist/tokens.js`. Never hardcode raw hex/px values in component CSS —
always reference the generated CSS variables (e.g. `var(--color-brand-500)`).

## Using an agent to scaffold new components

Give the agent: the token names it should use, the variants/states needed,
and a pointer to `Button.tsx`/`Button.stories.tsx`/`Button.test.tsx` as the
pattern to mirror. Have it open a PR rather than commit directly to `main` —
review it like any other contribution before merging.
