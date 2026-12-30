# Pico UI showcase

A statically exported Next.js documentation frontend for the Pico registry. The **components installed from this registry work with vanilla React + Vite**; Next.js is only the documentation site's static build tool.

## Local development

```sh
cd ui-registry
npm ci
npm run registry:build
npm run examples:sync
npm run dev
```

Open http://localhost:3000. To publish, push to `main`. The GitHub Pages workflow builds the registry, mirrors official shadcn examples and exports the docs.

## Official shadcn examples

`npm run examples:sync` mirrors the .tsx example files from:

- `shadcn-ui/ui/apps/v4/registry/bases/base/examples` (Base UI)
- `shadcn-ui/ui/apps/v4/registry/new-york-v4/examples` (classic variants)

The script creates `public/examples/index.json` and per-example source text files. These files are build artifacts, **not** runtime API calls. The component docs provide filtering, a source viewer and hosted visual previews when available.

**Limitations:** an official hosted iframe is not the same as compiling the source within Pico, and some classic variants only have source previews. Examples are upstream reference code and may require import or dependency changes to work against this registry. The existing Pico demo widgets are separate, simplified illustrations.

The upstream code is MIT licensed, copyright © 2023 shadcn. The generated example folder contains a copy of the license. See [upstream repository](https://github.com/shadcn-ui/ui).

## Hosting

GitHub Pages: https://codewithbenjii.github.io/shadcnbare/

The workflow uses `NEXT_PUBLIC_BASE_PATH=/shadcnbare`. The published registry endpoints remain at `/shadcnbare/r/`.
