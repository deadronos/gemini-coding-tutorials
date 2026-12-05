# gemini-coding-tutorials

Minimal dark-mode playground for implementing coding challenges as React subpages.

## Stack

- **TypeScript 7** (`tsc` native compiler)
- **Vite 8** + **React 19** + **React Router 8**
- **oxlint** (with `oxlint-tsgolint` type-aware linting)
- **oxfmt** (formatting)

## Scripts

```bash
pnpm dev        # start dev server
pnpm build      # typecheck + production build
pnpm typecheck  # TypeScript 7 typecheck
pnpm lint       # oxlint --type-aware
pnpm lint:fix   # oxlint --type-aware --fix
pnpm fmt        # format with oxfmt
pnpm fmt:check  # check formatting
pnpm check      # typecheck + lint + fmt:check
```

## Adding a Challenge Subpage

1. Create a folder under `src/challenges/<slug>/index.tsx` exporting a React component.
2. Register it in `src/challenges/registry.ts`.
3. It will automatically appear on `/` and be routed at `/challenges/<slug>`.
