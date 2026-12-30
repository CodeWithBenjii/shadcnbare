"use client"

import * as React from "react"

// This showcase follows the structure and exact sample transcript defined in
// registry/default/ai-elements/terminal.tsx.  It uses plain React and local
// CSS so the docs can render without importing the registry's mock AI runtime.
const commands = [
  { command: "pnpm lint", output: ["> acme-chat@0.1.0 lint", "> eslint ."] },
  { command: "pnpm test", output: [
    "> acme-chat@0.1.0 test", "> vitest run", "",
    " ✓ lib/ai.test.ts (6 tests) 41ms",
    " ✓ components/chat.test.tsx (9 tests) 212ms", "",
    " Test Files  2 passed (2)", "      Tests  15 passed (15)"
  ] },
  { command: "pnpm build", output: [
    "> acme-chat@0.1.0 build", "> next build", "",
    "   ▲ Next.js 16.3.0",
    "   Creating an optimized production build ...",
    " ✓ Compiled successfully in 4.2s",
    " ✓ Generating static pages (12/12)", "",
    "Route (app)                Size  First Load JS",
    "┌ ○ /                     1.9 kB       112 kB",
    "└ ƒ /api/chat              141 B       102 kB"
  ] }
] as const

export function TerminalShowcase() {
  const [step, setStep] = React.useState(-1)
  const [expanded, setExpanded] = React.useState<Record<number, boolean>>({2:true})
  const [speed, setSpeed] = React.useState<"stream"|"static">("stream")
  const [started, setStarted] = React.useState(false)
  const offsets = React.useMemo(() => {
    let offset = 0
    return commands.map(command => {const start = offset; offset += command.output.length + 2; return start})
  }, [])
  const total = offsets[2] + commands[2].output.length + 2
  React.useEffect(() => {
    if (!started || step >= total) return
    const id = window.setTimeout(() => setStep(value=>value+1), speed==="stream"?155:1)
    return () => window.clearTimeout(id)
  }, [step,started,total,speed])
  React.useEffect(() => { setStarted(true);setStep(0) }, [])
  const replay = () => {setExpanded({});setStep(-1);setStarted(false);requestAnimationFrame(()=>{setStarted(true);setStep(0)})}
  const done = step >= total
  return <div className="terminal-showcase">
    <div className="terminal-heading">
      <span className="terminal-heading-label">Agent conversation</span>
      <label className="terminal-speed">Playback <select value={speed} onChange={e=>setSpeed(e.target.value as "stream"|"static")}><option value="stream">Stream</option><option value="static">Fast</option></select></label>
    </div>
    <div className="terminal-user">Run the checks, then build the app.</div>
    <div className="terminal-trace" aria-label="Agent command execution trace">
      {commands.map((command,index)=>{
        const position = step - offsets[index]
        if (position < 0) return null
        const running = position <= command.output.length
        const output = command.output.slice(0,Math.min(command.output.length,Math.max(0,position+1))).join("\n")
        const isOpen = expanded[index] ?? (running ? output.length > 0 : index===2)
        return <div className="terminal-command" key={command.command}>
          <button className={"terminal-command-trigger"+(running?" running":"")} aria-expanded={isOpen} onClick={()=>setExpanded(value=>({...value,[index]:!isOpen}))}>
            <svg className="terminal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></svg>
            <span className="terminal-command-title">{running?"Running":"Ran"} {command.command}</span>
            {running && <span className="terminal-running-dot" aria-label="Running"/>}
            <svg className={"terminal-chevron"+(isOpen?" expanded":"")} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          {isOpen && <div className="terminal-output-shell"><pre className="terminal-output" aria-live="off"><code>{output}{running&&<span className="terminal-cursor">▋</span>}</code></pre></div>}
        </div>
      })}
    </div>
    {done && <p className="terminal-response">Lint and tests pass, and the build compiled both routes.</p>}
    <div className="terminal-footer"><button className="terminal-replay" disabled={!done} onClick={replay}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 11a9 9 0 1 1 3 6.7M3 4v7h7"/></svg> Replay</button><span>{done?"Completed · 3 commands":started?"Executing commands…":"Ready"}</span></div>
  </div>
}
