"use client"

import { useEffect, useMemo, useState } from "react"
import registry from "@/registry.json"
import { ComponentPreview, hasPreview } from "./component-preview"
import { NativeComponentPreview, hasNativePreview } from "./native-component-preview"
import { OfficialExamples } from "./official-examples"
import { OfficialDocumentation } from "./official-documentation"

type Item = { name: string; type: string; title?: string; description?: string; categories?: string[]; dependencies?: string[]; registryDependencies?: string[]; files?: { path: string; type: string; target?: string }[] }
const items: Item[] = registry.items
const categories = Array.from(new Set(items.map(item => item.categories?.[0] ?? "Other")))
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
const baseUrl = process.env.NEXT_PUBLIC_REGISTRY_URL ?? registry.homepage
const titleCase = (s: string) => s.replace(/(^|[- ])\w/g, x => x.toUpperCase()).replaceAll("-", " ")

function manifest(item: Item) {
  return JSON.stringify(item, null, 2)
}

export default function DocsPage() {
  const [selected, setSelected] = useState("button")
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState<"preview" | "manifest">("preview")
  const [copied, setCopied] = useState("")
  const [mobileNav, setMobileNav] = useState(false)
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const readHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1))
      if (items.some(item => item.name === key)) setSelected(key)
      else if (key === "getting-started") setSelected(key)
    }
    readHash()
    window.addEventListener("hashchange", readHash)
    return () => window.removeEventListener("hashchange", readHash)
  }, [])
  const filtered = useMemo(() => items.filter(item =>
    (item.name + " " + (item.title ?? "") + " " + (item.description ?? "")).toLowerCase().includes(query.toLowerCase())
  ), [query])
  const item = items.find(i => i.name === selected) ?? items.find(i => i.name === "button")!
  const gettingStarted = selected === "getting-started"
  const install = `npx shadcn@latest add @${registry.name}/${item.name}`
  const register = `npx shadcn@latest registry add @${registry.name}=${baseUrl}/r/{name}.json`
  const source = `https://github.com/CodeWithBenjii/shadcnbare/blob/main/ui-registry/${item.files?.[0]?.path ?? "registry.json"}`
  const choose = (name: string) => { setSelected(name); setTab("preview"); setMobileNav(false); window.location.hash = name; window.scrollTo({top:0,behavior:"smooth"}) }
  const copy = async (value: string, key: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(key); window.setTimeout(() => setCopied(""), 1800) } catch { /* clipboard may be unavailable */ }
  }
  return <div className={dark ? "docs-shell dark" : "docs-shell"}>
    <header className="site-header">
      <div className="header-left"><button className="icon-button mobile-only" aria-label="Toggle navigation" onClick={()=>setMobileNav(!mobileNav)}>☰</button><a className="brand" href={`${basePath}/`} onClick={e=>{e.preventDefault();choose("getting-started")}}><span className="brand-mark">◈</span> {registry.name}<span className="brand-suffix">/ components</span></a></div>
      <nav className="header-actions"><a href={`${basePath}/r/registry.json`} target="_blank" rel="noreferrer">Registry JSON ↗</a><a href="https://github.com/CodeWithBenjii/shadcnbare" target="_blank" rel="noreferrer">GitHub ↗</a><button className="icon-button" aria-label="Toggle dark mode" onClick={()=>setDark(!dark)}>{dark ? "☀" : "☾"}</button></nav>
    </header>
    <div className="docs-layout">
      <aside className={mobileNav ? "sidebar open" : "sidebar"}>
        <div className="sidebar-search"><span>⌕</span><input aria-label="Search components" placeholder="Search components..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>/</kbd></div>
        {!query && <div className="nav-group"><span className="nav-heading">Getting started</span><button className={gettingStarted ? "nav-link active" : "nav-link"} onClick={()=>choose("getting-started")}>Introduction</button></div>}
        {categories.map(category => {
          const found = filtered.filter(i => (i.categories?.[0] ?? "Other") === category)
          if (!found.length) return null
          return <div className="nav-group" key={category}><span className="nav-heading">{category} <span className="nav-count">{found.length}</span></span>{found.map(i => <button key={i.name} className={selected===i.name ? "nav-link active" : "nav-link"} onClick={()=>choose(i.name)}>{i.title || titleCase(i.name)}{(hasNativePreview(i.name) || i.name === "ai-terminal") && <span className="preview-dot" aria-label="Live demo available" />}</button>)}</div>
        })}
        {!filtered.length && <p className="nav-empty">No matching components.</p>}
        <div className="sidebar-footer">{items.length} registry items · React 19</div>
      </aside>
      <main className="doc-main">
        {gettingStarted ? <>
          <div className="eyebrow">INTRODUCTION</div><h1>Build with Pico</h1><p className="lead">A browsable shadcn-compatible registry of UI components, hooks and AI elements. Preview interactive examples, inspect registry metadata and install into your own vanilla React application.</p>
          <div className="info-note">This site uses Next.js for static documentation hosting. Installed components are for React apps; you do not need Next.js to use them. Components labeled "Real registry component" are imported directly from registry/default/ui. Other examples are source references or reconstructed demonstrations and are explicitly labeled.</div>
          <h2>1. Create a React + Vite app</h2><Code value="npm create vite@latest my-app -- --template react-ts\ncd my-app\nnpm install" onCopy={()=>copy("npm create vite@latest my-app -- --template react-ts\ncd my-app\nnpm install","vite")} copied={copied==="vite"}/>
          <h2>2. Initialize shadcn</h2><Code value="npx shadcn@latest init" onCopy={()=>copy("npx shadcn@latest init","init")} copied={copied==="init"}/>
          <h2>3. Register Pico</h2><Code value={register} onCopy={()=>copy(register,"register")} copied={copied==="register"}/>
          <h2>4. Install components</h2><Code value={`npx shadcn@latest add @${registry.name}/button\nnpx shadcn@latest add @${registry.name}/card`} onCopy={()=>copy(`npx shadcn@latest add @${registry.name}/button\nnpx shadcn@latest add @${registry.name}/card`,"add")} copied={copied==="add"}/>
          <h2>How the registry works</h2><p>Every item declares its source files, dependencies and optional relationships to other registry items. Selecting an item on the left shows its specific manifest and install command.</p>
          <p><a href="https://ui.shadcn.com/docs/installation/vite" target="_blank" rel="noreferrer">Official shadcn Vite installation guide ↗</a></p>
        </> : <>
          <div className="eyebrow">{item.categories?.[0] ?? "COMPONENTS"} <span>/</span> {item.type}</div>
          <h1>{item.title || titleCase(item.name)}</h1>
          <p className="lead">{item.description || `The ${item.name} item from the Pico registry.`}</p>
          <div className="meta-row"><span className="meta-chip">{item.type}</span>{hasNativePreview(item.name) ? <span className="meta-chip live-chip">● Real registry component</span> : item.name === "ai-terminal" ? <span className="meta-chip live-chip">● Interactive trace</span> : <span className="meta-chip">Example reference</span>}<a href={source} target="_blank" rel="noreferrer">View source ↗</a></div>
          {item.name !== "ai-terminal" && <OfficialExamples component={item.name} />}
          <section className="example-section"><div className="section-top"><h2>{hasNativePreview(item.name) ? "Live registry component" : item.name === "ai-terminal" ? "Terminal — interactive trace" : "Reference illustration"}</h2><div className="tab-list"><button className={tab==="preview" ? "tab active":"tab"} onClick={()=>setTab("preview")}>Preview</button><button className={tab==="manifest" ? "tab active":"tab"} onClick={()=>setTab("manifest")}>Registry JSON</button></div></div>
          {tab==="preview" ? <div className="preview-frame"><div className="preview-surface" key={item.name}>{hasNativePreview(item.name) ? <NativeComponentPreview name={item.name} /> : <ComponentPreview name={item.name}/> }</div><div className="preview-caption">{hasNativePreview(item.name) ? "Actual Pico registry source, rendered with Tailwind v4 and Base UI. These are the same components users install." : item.name === "ai-terminal" ? "Reconstructed from the Pico Terminal source transcript, including the command trace and Replay interaction. Not a direct mount of the registry component." : "Reference illustration only. This item needs a compiled registry fixture before it can be claimed as a real preview."}</div></div> : <Code value={manifest(item)} onCopy={()=>copy(manifest(item),"manifest")} copied={copied==="manifest"}/>}
          </section>
          {item.name === "ai-terminal" && <OfficialExamples component={item.name} />}
          <section><h2>Installation</h2><p>Add this component to a React project configured for the Pico registry.</p><Code value={install} onCopy={()=>copy(install,"install")} copied={copied==="install"}/><details><summary>First time using this registry?</summary><p>Run this command in your React + Vite application before installing items:</p><Code value={register} onCopy={()=>copy(register,"register")} copied={copied==="register"}/></details></section>
          <section><h2>Registry metadata</h2><div className="properties"><div><strong>Package type</strong><code>{item.type}</code></div><div><strong>Source</strong><code>{item.files?.[0]?.path ?? "—"}</code></div><div><strong>Dependencies</strong><span>{item.dependencies?.join(", ") || "None declared"}</span></div><div><strong>Registry dependencies</strong><span>{item.registryDependencies?.join(", ") || "None declared"}</span></div></div></section>
          <OfficialDocumentation component={item.name} />
          <section><h2>Source and configuration</h2><p>The published item manifest is available directly as JSON. It describes the actual files and dependencies installed by the shadcn CLI.</p><div className="doc-links"><a href={`${basePath}/r/${item.name}.json`} target="_blank" rel="noreferrer">Open published JSON ↗</a><a href={source} target="_blank" rel="noreferrer">Browse TypeScript source ↗</a></div></section>
          <div className="end-note">Built for React + Vite · Published using GitHub Pages</div>
        </>}
      </main>
      <aside className="right-rail"><div className="right-rail-inner"><strong>On this page</strong>{(gettingStarted?["Create a React + Vite app","Initialize shadcn","Register Pico","Install components"]:["Official shadcn examples","Installation","Documentation & API","Registry metadata","Source and configuration"]).map(t=><span key={t}>{t}</span>)}<div className="rail-card"><strong>Vanilla React</strong><p>Component consumers can use Vite, React Router or other React tooling. A Next.js runtime is not required.</p></div></div></aside>
    </div>
  </div>
}

function Code({value,onCopy,copied}:{value:string,onCopy:()=>void,copied:boolean}) {
  return <div className="code-box"><button className="copy-btn" onClick={onCopy}>{copied ? "Copied ✓" : "Copy"}</button><pre><code>{value}</code></pre></div>
}
