<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# UI components

Components are shadcn-style parts on Base UI. The whole site is styled with
Tailwind (CVA for variants) on the site's own tokens in
`src/styles/globals.css`; Tailwind's default theme is removed. Read
`docs/ui-patterns.md` before adding or changing anything in
`src/components/`. In short:

- Never run `shadcn init`; it overwrites the design tokens.
- One function per part, `data-slot` on each, props spread, `cn(base, className)`.
- Use the site's tokens (`bg-card`, `text-13`, `max-phone:`), never arbitrary values.
- Check styling changes with `pnpm visual` (docs/ui-patterns.md).
- Navigation that looks like a button is `ButtonLink`, not `Button`.
- Pass only data (no functions) from server components into Base UI parts.

After making changes, run `pnpm check` (lint, typecheck, Prettier) and fix all
errors. `pnpm format` formats; the pre-commit hook (lefthook) runs the same checks.

# Architecture diagrams

Case-study architecture is a hand-drawn Excalidraw sketch exported to SVG.
Read `docs/diagrams.md` before adding or changing one: get the architecture
from the project's code, lay it out with the shared spacing rules in
`scripts/diagrams/sketch.mjs`, and run `pnpm diagrams` (it audits gaps and
padding, then exports the SVG).

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
