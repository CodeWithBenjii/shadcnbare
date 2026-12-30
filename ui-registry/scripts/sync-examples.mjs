#!/usr/bin/env node
// Mirrors official shadcn/ui example sources for the static docs showcase.
// Upstream: https://github.com/shadcn-ui/ui (MIT, copyright 2023 shadcn).
// No Next.js runtime or API service is required to view the generated files.
import { mkdir, writeFile, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/examples")
const upstream = "https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/registry"
const folders = [
  { family: "base", source: "bases/base/examples", label: "Base UI" },
  { family: "new-york-v4", source: "new-york-v4/examples", label: "Classic examples" },
]
const registry = JSON.parse(await (await import("node:fs/promises")).readFile(path.resolve(root, "../../registry.json"), "utf8"))
const names = registry.items.map(i => i.name).sort((a,b) => b.length - a.length)
const slug = s => s.replace(/-(example|demo)$/, "").replace(/-((default|outline|secondary|ghost|destructive|link|icon|size|loading|rounded|with-icon|as-child|horizontal|vertical|api|orientation|plugin|spacing|responsive|separator|ellipsis|dropdown|input|nested|split|form|axis|grid|legend|tooltip))$/, "")
function associate(name) {
  const exact = names.find(n => name === n + "-example" || name === n + "-demo" || name === n)
  if (exact) return exact
  const prefix = names.find(n => name.startsWith(n + "-"))
  return prefix ?? slug(name)
}
async function request(url) {
  let error
  for (let retry=0;retry<3;retry++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "pico-docs-sync", ...(process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/") ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) }, signal: AbortSignal.timeout(25000) })
      if (!res.ok) throw new Error(`${res.status} ${url}`)
      return res
    } catch (e) { error=e; await new Promise(resolve=>setTimeout(resolve,400*(retry+1))) }
  }
  throw error
}
await rm(root, { recursive:true, force:true })
await mkdir(root, { recursive:true })
const examples=[]
for (const folder of folders) {
  const api = `https://api.github.com/repos/shadcn-ui/ui/contents/apps/v4/registry/${folder.source}`
  const listing = await (await request(api)).json()
  const files = listing.filter(f => f.name.endsWith(".tsx") && !f.name.startsWith("_"))
  await mkdir(path.join(root, folder.family), { recursive: true })
  let index = 0
  const workers = Array.from({length: 10}, async () => {
    while (index < files.length) {
      const file = files[index++]
      const name = file.name.slice(0,-4)
      try {
        const source = await (await request(`${upstream}/${folder.source}/${file.name}`)).text()
        await writeFile(path.join(root,folder.family,`${name}.txt`),source)
        examples.push({
          name,
          title: name.replace(/-/g," ").replace(/\b\w/g, x=>x.toUpperCase()),
          component: associate(name),
          family: folder.family,
          familyLabel: folder.label,
          source: `examples/${folder.family}/${name}.txt`,
          github: `https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/${folder.source}/${file.name}`,
          preview: folder.family === "base" ? `https://ui.shadcn.com/preview/base/${name}` : null,
        })
      } catch (error) {
        console.warn("Could not fetch official example",file.name,String(error))
      }
    }
  })
  await Promise.all(workers)
}
examples.sort((a,b)=>a.component.localeCompare(b.component)||a.family.localeCompare(b.family)||a.name.localeCompare(b.name))
await writeFile(path.join(root,"index.json"),JSON.stringify({source:"shadcn-ui/ui",license:"MIT",generatedAt:new Date().toISOString(),count:examples.length,examples},null,2))
await writeFile(path.join(root,"LICENSE.md"), `Official upstream example source files from https://github.com/shadcn-ui/ui\n\nMIT License\n\nCopyright (c) 2023 shadcn\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n`)
console.log(`Mirrored ${examples.length} upstream shadcn examples into public/examples`)
if (examples.length < 200) throw new Error("Upstream catalog unexpectedly small; refusing incomplete publish")
