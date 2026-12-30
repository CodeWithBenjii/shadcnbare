"use client"

import * as React from "react"

type DocEntry={id:string;title:string;description:string;category:string;source:string;upstream:string;headings:string[];previews:{name:string;style:string}[]}
type Index={docs:DocEntry[];count:number}
type Section={id:string;title:string;level:number;body:Segment[]}
type Segment={kind:"text"|"code"|"preview";value:string;lang?:string}
const basePath=process.env.NEXT_PUBLIC_BASE_PATH??""

function parse(source:string):Section[]{
  const lines=source.replace(/^---\s*\n[\s\S]*?\n---\s*/,"").split("\n")
  const sections:Section[]=[{id:"overview",title:"Overview",level:2,body:[]}]
  let section=sections[0]
  let fenced=false,lang="",code:string[]=[],paragraph:string[]=[]
  const flush=()=>{const value=paragraph.join(" ").trim();if(value)section.body.push({kind:"text",value});paragraph=[]}
  for(let i=0;i<lines.length;i++){
    const line=lines[i]
    const heading=line.match(/^(#{2,3})\s+(.+)/)
    const fence=line.match(/^\s*```([^\s]*)/)
    if(fence){
      if(fenced){section.body.push({kind:"code",lang,value:code.join("\n")});code=[];fenced=false}
      else {flush();fenced=true;lang=fence[1]}
      continue
    }
    if(fenced){code.push(line);continue}
    if(heading){flush();const title=heading[2].replace(/`/g,"");section={id:title.toLowerCase().replace(/[^a-z\d]+/g,"-"),title,level:heading[1].length,body:[]};sections.push(section);continue}
    if(line.includes("<ComponentPreview")){
      flush()
      const chunk=[line]
      while(!chunk.join(" ").includes("/>")&&i<lines.length-1)chunk.push(lines[++i])
      const fragment=chunk.join(" ")
      const name=fragment.match(/name="([^"]+)"/)?.[1]
      if(name)section.body.push({kind:"preview",value:name})
      continue
    }
    if(/^\s*<\/?[A-Z]/.test(line)||/^\s*<\/?(?:Step|Steps|Tabs|TabsList|TabsTrigger|TabsContent|CodeTabs|ComponentSource)/.test(line)) {flush();continue}
    if(/^\s*<\/?[a-zA-Z][^>]*>\s*$/.test(line)){flush();continue}
    if(!line.trim()){flush();continue}
    paragraph.push(line.trim())
  }
  flush()
  return sections.filter(s=>s.body.length)
}
function clean(value:string){
  return value.replace(/<[^>]+>/g,"").replace(/\[([^\]]+)\]\(([^)]+)\)/g,"$1 ($2)")
}
export function OfficialDocumentation({component}:{component:string}){
  const [index,setIndex]=React.useState<Index|null>(null)
  const [raw,setRaw]=React.useState("")
  const [error,setError]=React.useState("")
  const [copied,setCopied]=React.useState("")
  React.useEffect(()=>{
    fetch(`${basePath}/docs/index.json`).then(r=>{if(!r.ok)throw Error(`Docs index HTTP ${r.status}`);return r.json()}).then(setIndex).catch(e=>setError(String(e)))
  },[])
  const entry=React.useMemo(()=>index?.docs.find(e=>e.id===component),[component,index])
  React.useEffect(()=>{
    setRaw("");setError("")
    if(!entry)return
    let active=true
    fetch(`${basePath}/${entry.source}`).then(r=>{if(!r.ok)throw Error(`Docs HTTP ${r.status}`);return r.text()}).then(t=>{if(active)setRaw(t)}).catch(e=>{if(active)setError(String(e))})
    return ()=>{active=false}
  },[entry?.source])
  const sections=React.useMemo(()=>parse(raw),[raw])
  if(error)return <section className="canonical-docs"><div className="info-note">The official documentation could not load: {error}. Try rebuilding with <code>npm run docs:sync</code>.</div></section>
  if(!entry)return <section className="canonical-docs"><p>{index?"No official documentation page is mapped to this registry item.":"Loading official documentation…"}</p></section>
  const copy=async(value:string,id:string)=>{try{await navigator.clipboard.writeText(value);setCopied(id)}catch{}}
  return <section className="canonical-docs">
    <div className="section-top"><h2>Documentation & API</h2><a href={entry.upstream} target="_blank" rel="noreferrer">Original documentation ↗</a></div>
    <p>This guide follows the official <strong>{entry.title}</strong> documentation. It includes the documented examples, usage, states, and API notes, rather than generic placeholder content. Install commands in upstream examples may use <code>shadcn add</code>; for Pico, use the <code>@pico</code> registry command shown above.</p>
    <nav className="doc-chapters" aria-label="Documentation sections">{sections.filter(s=>s.level===2).map(s=><a key={s.id} href={`#doc-${s.id}`}>{s.title}</a>)}</nav>
    {sections.map((section,index)=><article key={index} className="doc-chapter" id={`doc-${section.id}`}>
      {section.level===2?<h3>{section.title}</h3>:<h4>{section.title}</h4>}
      {section.body.map((block,j)=>{
        if(block.kind==="code"){const key=index+"-"+j;return <div className="code-box" key={key}><button className="copy-btn" onClick={()=>copy(block.value,key)}>{copied===key?"Copied ✓":"Copy"}</button><pre><code>{block.value}</code></pre>{block.lang&&<div className="code-language">{block.lang}</div>}</div>}
        if(block.kind==="preview")return <div className="canonical-preview-ref" key={j}><span>Official example: <code>{block.value}</code></span><a href={entry.upstream} target="_blank" rel="noreferrer">View on shadcn ↗</a></div>
        return <p key={j}>{clean(block.value)}</p>
      })}
    </article>)}
    <p className="upstream-credit">Reference docs © shadcn · MIT licensed · <a href={entry.upstream} target="_blank" rel="noreferrer">Original MDX source ↗</a></p>
  </section>
}
