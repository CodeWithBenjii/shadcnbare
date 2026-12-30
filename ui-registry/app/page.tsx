import registry from "@/registry.json"

const baseUrl =
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? registry.homepage

const groups = new Map<string, typeof registry.items>()
for (const item of registry.items) {
  const category = item.categories?.[0] ?? "Other"
  const group = groups.get(category) ?? []
  group.push(item)
  groups.set(category, group)
}

export default function DocsPage() {
  return (
    <main>
      <h1>{registry.name} registry</h1>
      <p>
        A shadcn registry with {registry.items.length} default components,
        hooks and utilities, sourced from shadcn/ui&apos;s Base UI defaults and
        ready for a vanilla React + Vite project.
      </p>

      <h2>Install an item</h2>
      <p>Register the namespace once in the consuming project:</p>
      <pre>
        <code>{`npx shadcn@latest registry add @${registry.name}=${baseUrl}/r/{name}.json`}</code>
      </pre>
      <p>Then install any item by name:</p>
      <pre>
        <code>{`npx shadcn@latest add @${registry.name}/button
npx shadcn@latest add @${registry.name}/sidebar`}</code>
      </pre>
      <p className="muted">
        Items declare their own npm and registry dependencies, so adding one
        installs everything it needs. The catalog is available at{" "}
        <a href="r/registry.json">r/registry.json</a>.
      </p>

      <h2>Vite setup</h2>
      <p>
        These are the Base UI components (style <code>base-nova</code>). They
        target Tailwind CSS v4, React 19 and <code>@base-ui/react</code>. A
        Vite project created with <code>npx shadcn@latest init</code> already
        has the required aliases, CSS variables and icon library. Dark mode
        uses <code>theme-provider</code> and <code>mode-toggle</code>, and RTL
        uses <code>direction</code>.
      </p>

      {[...groups].map(([category, items]) => (
        <section key={category}>
          <h2>
            {category} <span className="count">{items.length}</span>
          </h2>
          <ul>
            {items.map((item) => (
              <li key={item.name}>
                <a href={`r/${item.name}.json`}>
                  <code>{item.name}</code>
                </a>{" "}
                <span className="muted">
                  — {item.description}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Local development</h2>
      <pre>
        <code>{`npm install
npm run registry:sync    # pull item sources from shadcn/ui into registry/
npm run registry:build   # write registry JSON to public/r
npm run dev              # serves the docs page and JSON at /r/*.json`}</code>
      </pre>
    </main>
  )
}
