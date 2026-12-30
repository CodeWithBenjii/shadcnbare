"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import { Badge } from "@/registry/default/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/registry/default/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/registry/default/ui/alert"
import { Switch } from "@/registry/default/ui/switch"
import { Separator } from "@/registry/default/ui/separator"
import { Progress, ProgressLabel, ProgressValue } from "@/registry/default/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/default/ui/tabs"
import { Slider } from "@/registry/default/ui/slider"
import { TerminalDemo } from "@/registry/default/ai-elements/terminal"

const supported=new Set(["ai-terminal","button","input","label","badge","card","alert","switch","separator","progress","tabs","slider"])

export function hasNativePreview(name:string){return supported.has(name)}

export function NativeComponentPreview({name}:{name:string}) {
  const [email,setEmail]=React.useState("")
  const [enabled,setEnabled]=React.useState(true)
  const [progress,setProgress]=React.useState(45)
  const [clicks,setClicks]=React.useState(0)

  switch(name){
    case "ai-terminal":return <TerminalDemo />
    case "button":return <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">{(["default","secondary","outline","ghost","destructive","link"] as const).map(variant=><Button key={variant} variant={variant} onClick={()=>setClicks(v=>v+1)}>{variant.charAt(0).toUpperCase()+variant.slice(1)}</Button>)}</div>
      <div className="flex flex-wrap items-center gap-2">{(["xs","sm","default","lg","icon"] as const).map(size=><Button key={size} size={size} variant="outline" onClick={()=>setClicks(v=>v+1)}>{size==="icon"?"✦":size}</Button>)}</div>
      <div className="text-xs text-muted-foreground">{clicks} button interactions</div>
    </div>
    case "input":case "label":return <div className="flex w-full max-w-sm flex-col gap-3">
      <Label htmlFor="native-preview-email">Email address</Label>
      <Input id="native-preview-email" type="email" placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)}/>
      <p className="text-xs text-muted-foreground">{email? `Entered: ${email}`:"Enter an email to test the component."}</p>
      <Input aria-label="Disabled input" disabled placeholder="Disabled input" />
    </div>
    case "badge":return <div className="flex flex-wrap gap-3">{(["default","secondary","outline","destructive","ghost","link"] as const).map(variant=><Badge key={variant} variant={variant}>{variant}</Badge>)}</div>
    case "card":return <Card className="w-full max-w-sm">
      <CardHeader><CardTitle>Project settings</CardTitle><CardDescription>Manage your Pico registry workspace.</CardDescription></CardHeader>
      <CardContent className="flex flex-col gap-3"><Label htmlFor="native-card-name">Project name</Label><Input id="native-card-name" placeholder="My app"/></CardContent>
      <CardFooter className="flex justify-end"><Button onClick={()=>setClicks(v=>v+1)}>Save changes {clicks>0?"✓":""}</Button></CardFooter>
    </Card>
    case "alert":return <div className="flex w-full max-w-lg flex-col gap-3"><Alert><AlertTitle>Heads up!</AlertTitle><AlertDescription>You can use this library in a vanilla React application.</AlertDescription></Alert><Alert variant="destructive"><AlertTitle>Something went wrong</AlertTitle><AlertDescription>This is the destructive alert variant.</AlertDescription></Alert></div>
    case "switch":return <div className="flex items-center gap-3"><Switch checked={enabled} onCheckedChange={setEnabled}/><Label>{enabled?"Notifications enabled":"Notifications disabled"}</Label></div>
    case "separator":return <div className="w-full max-w-md space-y-3"><div>Profile</div><Separator/><div className="text-sm text-muted-foreground">Account settings</div></div>
    case "progress":return <div className="flex w-full max-w-sm flex-col gap-3"><Progress value={progress}><ProgressLabel>Upload progress</ProgressLabel><ProgressValue /></Progress><input type="range" aria-label="Adjust progress" min={0} max={100} value={progress} onChange={e=>setProgress(+e.target.value)} /></div>
    case "tabs":return <Tabs defaultValue="account" className="w-full max-w-md"><TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger></TabsList><TabsContent value="account" className="rounded-lg border border-border p-4">Edit your account information.</TabsContent><TabsContent value="password" className="rounded-lg border border-border p-4">Update your password.</TabsContent></Tabs>
    case "slider":return <div className="flex w-full max-w-sm flex-col gap-3"><Label>Volume: {progress}%</Label><Slider value={[progress]} onValueChange={(v)=>setProgress(typeof v === "number" ? v : (v[0] ?? 0))} /></div>
    default:return null
  }
}
