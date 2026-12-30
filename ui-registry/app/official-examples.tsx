"use client"

import { useEffect, useMemo, useState } from "react"

type OfficialExample = {name:string;title:string;component:string;family:string;familyLabel:string;source:string;github:string;preview:string|null}
type Index = { count:number;generatedAt:string;examples:OfficialExample[] }
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
export function OfficialExamples({component}:{component:string}) {
  const [index,setIndex]=useState<Index|null>(null)
  const [error,setError]=useState("")
  const [choice,setChoice]=useState("")
  const [code,setCode]=useState("")
  const [view,setView]=useState<"preview"|"source">("preview")
  const [filter,setFilter]=useState<"all"|"base"|"new-york-v4">("all")
  const [copied,setCopied]=useState(false)
  useEffect(()=>{
    fetch(`${basePath}/examples/index.json`)
      .then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json()})
      .then(setIndex).catch(e=>setError(String(e)))
  },[])
  const available = useMemo(()=>index?.examples.filter(e=>e.component===component)??[],[component,index])
  const visible = available.filter(e=>filter==="all" || e.family===filter)
  const selected = visible.find(e=>e.name===choice) ?? visible[0]
  useEffect(()=>{
    setChoice("");setFilter("all");setView("preview")
  },[component])
  useEffect(()=>{
    if(!selected){setCode("");return}
    let active=true
    setCode("Loading official example source…")
    fetch(`${basePath}/${selected.source}`).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.text()}).then(t=>{if(active)setCode(t)}).catch(e=>{if(active)setCode(`Source unavailable: ${String(e)}`)})
    return ()=>{active=false}
  },[selected?.source])
  const copy=async()=>{if(!code)return;try{await navigator.clipboard.writeText(code);setCopied(true);window.setTimeout(()=>setCopied(false),1400)}catch{}}
  return <section className="upstream-examples">
    <div className="section-top"><h2>Official shadcn examples</h2><span className="meta-chip">{index ? `${available.length} for this component · ${index.count} total` : "Loading…"}</span></div>
    <p>Browse upstream examples from <a href="https://github.com/shadcn-ui/ui" target="_blank" rel="noreferrer">shadcn-ui/ui</a>. Source is mirrored at build time under the original MIT license. These examples are reference implementations, not guaranteed to be compatible with Pico without adapting their imports.</p>
    {error && <div className="info-note">The examples index is not available yet. Run <code>npm run examples:sync</code> and rebuild. {error}</div>}
    {index && !available.length && <div className="info-note">There are no matched upstream examples for this registry item. The local React illustration below is still available.</div>}
    {!!available.length && <>
      <div className="example-controls">
        <label className="demo-label" htmlFor="official-example-choice">Example</label>
        <select id="official-example-choice" className="demo-input" value={selected?.name} onChange={e=>{setChoice(e.target.value);setView("preview")}}>
          {visible.map(e=><option key={e.family+e.name} value={e.name}>{e.title} · {e.familyLabel}</option>)}
        </select>
        <div className="tab-list">
          {(["all","base","new-york-v4"] as const).map(f=><button key={f} className={filter===f?"tab active":"tab"} onClick={()=>{setFilter(f);setChoice("")}}>{f==="all"?"All":f==="base"?"Base UI":"Classic"}</button>)}
        </div>
      </div>
      {selected ? <>
        <div className="section-top official-tabs"><div className="tab-list"><button className={view==="preview"?"tab active":"tab"} onClick={()=>setView("preview")}>Live preview</button><button className={view==="source"?"tab active":"tab"} onClick={()=>setView("source")}>Source code</button></div><a href={selected.github} target="_blank" rel="noreferrer">Upstream source ↗</a></div>
        {view==="source"?<div className="code-box"><button className="copy-btn" onClick={copy}>{copied?"Copied ✓":"Copy source"}</button><pre><code>{code}</code></pre></div>:
          selected.preview?<div className="official-preview"><iframe title={selected.title+" — official shadcn preview"} src={selected.preview} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" /><div className="preview-caption">Official shadcn Base UI example, embedded from shadcn.com. If the preview is blocked in your browser, <a href={selected.preview} target="_blank" rel="noreferrer">open the example directly ↗</a>.</div></div>:
          <div className="info-note">This classic example is available as source code. Select <strong>Source code</strong> above to view the upstream implementation. A locally compiled visual preview is not available for this variant.</div>
        }
      </>:<div className="info-note">No examples in this family for this component. Switch to All.</div>}
      <p className="upstream-credit">{available.length} matched examples · Synced from <a href="https://github.com/shadcn-ui/ui" target="_blank" rel="noreferrer">shadcn-ui/ui</a> · MIT license</p>
    </>}
  </section>
}
