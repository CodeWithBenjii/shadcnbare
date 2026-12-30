#!/usr/bin/env node
// Mirrors upstream MDX component documentation into static JSON metadata/source.
// The original MDX is preserved for reference; docs rendering uses a safe,
// deliberately restricted Markdown presentation instead of executing MDX.
import {mkdir, writeFile, rm} from "node:fs/promises"
import path from "node:path"
import {fileURLToPath} from "node:url"

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../public/docs")
const upstream="https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/content/docs"
const api="https://api.github.com/repos/shadcn-ui/ui/contents/apps/v4/content/docs"
const families=[
  {folder:"components/base",prefix:"",category:"Components"},
  {folder:"ai-elements/base",prefix:"ai-",category:"AI Elements"},
]
const entries=[]
async function load(url){
  for(let n=0;n<3;n++){
    try{
      const response=await fetch(url,{headers:{"User-Agent":"pico-docs-sync",...(process.env.GITHUB_TOKEN&&url.startsWith("https://api.github.com/")?{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}:{})},signal:AbortSignal.timeout(30000)})
      if(!response.ok)throw Error(`${response.status}: ${url}`)
      return response
    }catch(e){if(n===2)throw e;await new Promise(r=>setTimeout(r,350*(n+1)))}
  }
}
await rm(root,{recursive:true,force:true})
await mkdir(root,{recursive:true})
for(const {folder,prefix,category} of families){
  const all=await (await load(`${api}/${folder}`)).json()
  const docs=all.filter(item=>item.name.endsWith(".mdx"))
  let position=0
  await Promise.all(Array.from({length:8},async()=>{
    while(position<docs.length){
      const file=docs[position++]
      const name=file.name.replace(/\.mdx$/,"")
      const id=prefix+name
      try{
        const content=await (await load(`${upstream}/${folder}/${file.name}`)).text()
        await writeFile(path.join(root,`${id}.txt`),content)
        const front=content.match(/^---\s*\n([\s\S]*?)\n---/)?.[1]||""
        const title=front.match(/^title:\s*(.*)$/m)?.[1]||name
        const description=front.match(/^description:\s*(.*)$/m)?.[1]||""
        const previews=[...content.matchAll(/<ComponentPreview\b([\s\S]*?)\/>/g)].map((match)=>{
          const args=match[1]
          return {name:args.match(/\bname="([^"]+)"/)?.[1]??"",style:args.match(/\bstyleName="([^"]+)"/)?.[1]??"base-nova"}
        }).filter(preview=>preview.name)
        const headings=[...content.matchAll(/^#{2,3}\s+(.+)$/gm)].map(match=>match[1])
        entries.push({
          id,title,description,category,headings,previews,
          source:`docs/${id}.txt`,
          upstream:`https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/${folder}/${file.name}`
        })
      }catch(e){console.warn("Unable to sync",file.name,String(e))}
    }
  }))
}
entries.sort((a,b)=>a.id.localeCompare(b.id))
await writeFile(path.join(root,"index.json"),JSON.stringify({source:"shadcn-ui/ui",version:"main",updatedAt:new Date().toISOString(),count:entries.length,docs:entries},null,2))
await writeFile(path.join(root,"README.txt"),"Documentation adapted from https://github.com/shadcn-ui/ui (MIT license, copyright 2023 shadcn). Source MDX preserved for reference.\n")
console.log(`Mirrored ${entries.length} official shadcn documentation pages`)
if(entries.length<75)throw Error("Upstream documentation sync incomplete")
