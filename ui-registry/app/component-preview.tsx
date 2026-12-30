"use client"

import { useState } from "react"

type PreviewProps = { name: string }
const options = ["React", "Vue", "Svelte"]
const cn = (...parts: string[]) => parts.join(" ")

export const hasPreview = (name: string) => [
  "button","button-group","input","input-group","textarea","checkbox","radio-group","select","native-select",
  "switch","slider","label","field","badge","alert","avatar","card","table","progress","spinner","skeleton",
  "separator","tabs","accordion","collapsible","toggle","toggle-group","breadcrumb","pagination","kbd",
  "empty","item","tooltip","popover","dialog","alert-dialog","sheet","dropdown-menu","hover-card",
  "navigation-menu","menubar","scroll-area","aspect-ratio","calendar","date-picker","input-otp",
  "ai-suggestion","ai-prompt-input","ai-message","ai-model-selector","ai-plan","ai-queue","ai-task",
  "ai-context","ai-file-tree","ai-tool","ai-terminal","ai-reasoning","ai-sources","ai-stack-trace",
  "ai-subagent","ai-inline-citation","hello-world","use-counter"
].includes(name)

export function ComponentPreview({ name }: PreviewProps) {
  const [checked, setChecked] = useState(true)
  const [value, setValue] = useState(55)
  const [tab, setTab] = useState("Account")
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [count, setCount] = useState(0)
  const [selected, setSelected] = useState("React")
  const [date, setDate] = useState("")
  const [items, setItems] = useState(["Research requirements", "Build components", "Publish docs"])
  const trigger = (label: string) => <button className="demo-btn" onClick={() => setOpen(!open)}>{label}</button>
  const pill = (label: string) => <span className="demo-badge">{label}</span>
  const check = <label className="demo-check"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} /> Accept terms and conditions</label>
  const textField = <input className="demo-input" aria-label="Example text" placeholder="Type something..." value={text} onChange={e => setText(e.target.value)} />
  const selectField = <select className="demo-input" aria-label="Framework" value={selected} onChange={e => setSelected(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select>
  const panel = (children: React.ReactNode) => <div className="demo-panel">{children}</div>

  switch (name) {
    case "button": case "button-group": case "hello-world":
      return <div className="demo-row"><button className="demo-btn" onClick={() => setCount(count+1)}>Primary {count || ""}</button><button className="demo-btn secondary" onClick={() => setCount(0)}>Secondary</button><button className="demo-btn outline" onClick={() => setCount(count+1)}>Outline</button><button className="demo-btn ghost" onClick={() => setCount(count+1)}>Ghost</button><button disabled className="demo-btn">Disabled</button></div>
    case "input": case "input-group": case "field": case "label":
      return <div className="demo-stack"><label className="demo-label" htmlFor="preview-input">Email address</label><input id="preview-input" className="demo-input" type="email" placeholder="you@example.com" value={text} onChange={e => setText(e.target.value)} /><small>Enter an email to see a controlled React input.</small></div>
    case "textarea":
      return <div className="demo-stack"><label className="demo-label">Message</label><textarea className="demo-input" rows={4} placeholder="Write your message..." value={text} onChange={e => setText(e.target.value)} /><small>{text.length} characters</small></div>
    case "checkbox": return check
    case "radio-group":
      return <div className="demo-stack">{options.map(o => <label className="demo-check" key={o}><input type="radio" name="framework" checked={selected === o} onChange={() => setSelected(o)} /> {o}</label>)}</div>
    case "select": case "native-select": case "ai-model-selector": return <div className="demo-stack"><label className="demo-label">Select a model or framework</label>{selectField}<small>Selected: {selected}</small></div>
    case "switch": return <label className="demo-row"><input role="switch" type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} /> Notifications {checked ? "on" : "off"}</label>
    case "slider": return <div className="demo-stack"><input type="range" min="0" max="100" value={value} onChange={e => setValue(+e.target.value)} /><small>Volume: {value}%</small></div>
    case "badge": return <div className="demo-row">{pill("Default")}<span className="demo-badge muted-badge">Secondary</span><span className="demo-badge success-badge">Success</span><span className="demo-badge danger-badge">Destructive</span></div>
    case "alert": return panel(<><strong>Heads up!</strong><p>This is an example alert with a title and description.</p></>)
    case "card": return panel(<><h3>Project overview</h3><p>Manage your account and track your components.</p><div className="demo-row">{pill("Active")}<button className="demo-btn" onClick={() => setCount(count+1)}>Continue {count || ""}</button></div></>)
    case "avatar": return <div className="demo-row"><span className="demo-avatar">BJ</span><span className="demo-avatar alt">UI</span><span className="demo-avatar small">A</span></div>
    case "table": return <table className="demo-table"><thead><tr><th>Name</th><th>Status</th><th>Role</th></tr></thead><tbody><tr><td>Alex</td><td>Active</td><td>Admin</td></tr><tr><td>Jordan</td><td>Active</td><td>Editor</td></tr><tr><td>Taylor</td><td>Pending</td><td>Viewer</td></tr></tbody></table>
    case "progress": case "ai-context": return <div className="demo-stack"><div className="demo-row"><strong>Progress</strong><span>{value}%</span></div><progress value={value} max={100} /><input aria-label="Adjust progress" type="range" value={value} onChange={e => setValue(+e.target.value)} /></div>
    case "spinner": return <div className="demo-row"><span className="demo-spinner" /> Loading content…</div>
    case "skeleton": return <div className="demo-stack"><div className="demo-skeleton" style={{width:60,height:60,borderRadius:"50%"}}/><div className="demo-skeleton" style={{width:220}}/><div className="demo-skeleton" style={{width:160}}/></div>
    case "separator": return <div className="demo-stack"><span>First section</span><hr className="demo-separator"/><span>Second section</span></div>
    case "tabs": return <div className="demo-stack"><div className="demo-row">{["Account","Password","Settings"].map(t => <button key={t} className={cn("demo-tab",tab===t ? "active" : "")} onClick={() => setTab(t)}>{t}</button>)}</div>{panel(<><strong>{tab}</strong><p>Manage your {tab.toLowerCase()} preferences.</p></>)}</div>
    case "accordion": case "collapsible": return <div className="demo-stack">{trigger(open ? "− What is Pico?" : "+ What is Pico?")}{open && panel(<p>Pico is a shadcn-compatible component registry.</p>)}</div>
    case "toggle": case "toggle-group": return <div className="demo-row"><button aria-pressed={checked} className={cn("demo-btn",checked ? "" : "outline")} onClick={() => setChecked(!checked)}>Bold</button><button aria-pressed={open} className={cn("demo-btn",open ? "" : "outline")} onClick={() => setOpen(!open)}>Italic</button></div>
    case "breadcrumb": return <div className="demo-row"><span>Docs</span><span>/</span><span>Components</span><span>/</span><strong>Breadcrumb</strong></div>
    case "pagination": return <div className="demo-row"><button className="demo-btn outline" onClick={() => setCount(Math.max(0,count-1))}>Previous</button>{[1,2,3].map(n=><button key={n} className={cn("demo-tab",count===n-1 ? "active" : "")} onClick={()=>setCount(n-1)}>{n}</button>)}<button className="demo-btn outline" onClick={()=>setCount(Math.min(2,count+1))}>Next</button></div>
    case "kbd": return <div className="demo-row"><kbd>⌘</kbd><kbd>K</kbd><span>to open the command menu</span></div>
    case "empty": return panel(<div className="demo-center"><strong>No results found</strong><p>Try creating your first item.</p><button className="demo-btn" onClick={()=>setCount(count+1)}>Create item {count || ""}</button></div>)
    case "item": return panel(<div className="demo-row"><span className="demo-avatar small">P</span><div><strong>Project settings</strong><p>Configure your workspace</p></div><span>›</span></div>)
    case "tooltip": case "hover-card": return <div className="demo-stack"><span className="demo-muted">Hover over the button for more information.</span><button className="demo-btn outline" title="Helpful context for this action">Hover me</button></div>
    case "popover": case "dropdown-menu": case "navigation-menu": case "menubar":
      return <div className="demo-stack">{trigger(open ? "Close menu" : "Open menu ▾")}{open && panel(<div className="demo-stack">{["Profile","Settings","Log out"].map(v=><button key={v} className="demo-menu-item" onClick={()=>{setSelected(v);setOpen(false)}}>{v}</button>)}</div>)}<small>Last selected: {selected}</small></div>
    case "dialog": case "alert-dialog": case "sheet":
      return <>{trigger("Open " + name.replace("-"," "))}{open && <div className="demo-backdrop"><div role="dialog" aria-modal="true" aria-label="Example dialog" className="demo-modal"><h3>Are you sure?</h3><p>This is a demonstration of an interactive overlay.</p><div className="demo-row"><button className="demo-btn outline" onClick={()=>setOpen(false)}>Cancel</button><button className="demo-btn" onClick={()=>setOpen(false)}>Continue</button></div></div></div>}</>
    case "scroll-area": return <div className="demo-scroll">{Array.from({length:16},(_,i)=><div key={i} className="demo-list-row">Item {i+1}</div>)}</div>
    case "aspect-ratio": return <div className="demo-aspect">16 : 9</div>
    case "calendar": case "date-picker": return <div className="demo-stack"><label className="demo-label">Choose a date</label><input className="demo-input" type="date" value={date} onChange={e=>setDate(e.target.value)}/><small>{date || "No date selected"}</small></div>
    case "input-otp": return <div className="demo-stack"><label className="demo-label">Verification code</label><input className="demo-input" inputMode="numeric" maxLength={6} placeholder="••••••" value={text} onChange={e=>setText(e.target.value.replace(/\D/g,"").slice(0,6))}/><small>{text.length}/6 digits</small></div>
    case "use-counter": return <div className="demo-row"><button className="demo-btn outline" onClick={()=>setCount(count-1)}>−</button><strong>{count}</strong><button className="demo-btn" onClick={()=>setCount(count+1)}>+</button><button className="demo-btn ghost" onClick={()=>setCount(0)}>Reset</button></div>
    case "ai-suggestion": return <div className="demo-row">{["Explain this code","Write tests","Find bugs"].map(t=><button key={t} className="demo-btn outline" onClick={()=>setText(t)}>{t}</button>)}{text && <small>Selected: {text}</small>}</div>
    case "ai-prompt-input": return <div className="demo-stack"><textarea className="demo-input" placeholder="Ask anything…" value={text} onChange={e=>setText(e.target.value)}/><div className="demo-row"><button className="demo-btn" onClick={()=>setText("")}>Send ↗</button><small>{text.length} characters</small></div></div>
    case "ai-message": return <div className="demo-stack"><div className="demo-chat user">Can you build a component showcase?</div><div className="demo-chat">Absolutely. Here is a reusable React example.</div></div>
    case "ai-plan": case "ai-queue": case "ai-task": return panel(<div className="demo-stack"><strong>Implementation plan</strong>{items.map((it,i)=><label className="demo-check" key={it}><input type="checkbox" checked={i<count} onChange={()=>setCount(i<count ? i : i+1)}/>{it}</label>)}<button className="demo-btn outline" onClick={()=>setCount((count+1)%4)}>Advance step</button></div>)
    case "ai-file-tree": return panel(<pre className="demo-tree">src/{"\n"}  components/{"\n"}    button.tsx{"\n"}    card.tsx{"\n"}  app.tsx</pre>)
    case "ai-tool": return panel(<><strong>Tool call · read_file</strong><pre className="demo-tree">{'{ "path": "src/app.tsx" }'}</pre>{pill("Completed")}</>)
    case "ai-terminal": return panel(<><strong>Terminal</strong><pre className="demo-tree">$ npm run build{"\n"}✓ Compiled successfully</pre></>)
    case "ai-reasoning": return <div className="demo-stack">{trigger("Reasoning summary ▾")}{open && panel(<p>Reviewing available components and choosing a simple implementation.</p>)}</div>
    case "ai-sources": case "ai-inline-citation": return <div className="demo-stack"><strong>Sources</strong><a href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">shadcn/ui documentation ↗</a></div>
    case "ai-stack-trace": return panel(<><strong>Build failed</strong><pre className="demo-tree">Error: Example exception{"\n"}  at App (src/app.tsx:12)</pre></>)
    case "ai-subagent": return panel(<><div className="demo-row"><span className="demo-avatar small">A</span><strong>Research subagent</strong>{pill("Complete")}</div><p>Reviewed the component registry and returned a summary.</p></>)
    default: return <div className="demo-center"><strong>Live preview not implemented yet</strong><p>This item is in the registry, but needs a dedicated example built from its source. See the install command and manifest below.</p></div>
  }
}
