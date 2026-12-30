# Pico UI registry and component showcase

A static Next.js documentation frontend deployed to GitHub Pages. The **installable UI components are vanilla React** (React 19, Base UI, Tailwind CSS v4), and do not depend on Next.js at runtime.

## Run locally

```sh
cd ui-registry
npm install
npm run registry:build
npm run examples:sync
npm run docs:sync
npm run dev
```

View http://localhost:3000. The GitHub Pages workflow runs the sync/build pipeline and exports the site.

## Live registry component previews

Real preview fixtures live in `app/native-component-preview.tsx` and **import components directly from `registry/default/ui/*`**. The Terminal fixture imports `TerminalDemo` directly from `registry/default/ai-elements/terminal.tsx`. Shared styling is supplied by Tailwind v4 and shadcn design tokens in `app/globals.css`.

The available live mounts include Button, Input, Label, Badge, Card, Alert, Switch, Separator, Progress, Tabs, Slider, Textarea, Skeleton, Spinner, Kbd, Table, Avatar, Aspect Ratio, Empty, and AI Terminal.

For components without a compiled preview fixture, the documentation deliberately shows **no misleading mock**. Use the upstream source examples and official usage/API guide until a fixture is added.

## Official docs and example sources

- `npm run docs:sync` mirrors Base UI and AI Elements MDX guides from `shadcn-ui/ui/apps/v4/content/docs` to `public/docs`, including title, description, documented preview names, sections, and API notes.
- `npm run examples:sync` mirrors official source examples from `shadcn-ui/ui/apps/v4/registry/bases/base/examples` and `.../new-york-v4/examples` to `public/examples`.

Both scripts are build-time tools. GitHub Actions uses the repository's read-only `GITHUB_TOKEN` for public GitHub API requests to avoid anonymous rate limiting. The built static site needs no GitHub API access.

Official examples remain upstream reference code and may need import/dependency adaptation to run in Pico. Existing hosted preview frames cannot be guaranteed to embed in every browser; source code is always available.

Upstream documentation and examples are distributed under the MIT license, copyright © 2023 shadcn: https://github.com/shadcn-ui/ui

## Hosting

GitHub Pages: https://codewithbenjii.github.io/shadcnbare/

The workflow uses `NEXT_PUBLIC_BASE_PATH=/shadcnbare`. Published registry JSON remains under `/shadcnbare/r/`.
